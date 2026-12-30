import { SAMPLE_SALES, type SalesRecord } from "@/data/portfolio";

export type SqlPreset = "category" | "monthly" | "segment" | "margin";
export type RegionFilter = "ALL" | "West" | "North" | "South";

export interface QueryResultRow {
  label: string;
  secondary?: string;
  orders: number;
  units: number;
  value: number;
  marginPct?: number;
}

export interface QueryExecution {
  sql: string;
  chartTitle: string;
  preset: SqlPreset;
  region: RegionFilter;
  summary: string;
  valueUnit: "inr" | "pct";
  columns: { key: string; label: string; num?: boolean }[];
  rows: QueryResultRow[];
  sourceCount: number;
}

export function formatINR(num: number): string {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

export function parseNaturalLanguage(input: string): {
  preset: SqlPreset;
  region: RegionFilter;
  categoryFilter: SalesRecord["category"][] | null;
  note: string;
} {
  const q = input.toLowerCase();

  let region: RegionFilter = "ALL";
  if (q.includes("west") || q.includes("gujarat") || q.includes("mh")) region = "West";
  else if (q.includes("north")) region = "North";
  else if (q.includes("south")) region = "South";

  const categoryFilter: SalesRecord["category"][] = [];
  if (q.includes("hardware")) categoryFilter.push("Hardware");
  if (q.includes("cloud") || q.includes("storage")) categoryFilter.push("Cloud Storage");
  if (q.includes("analytic") || q.includes("tool")) categoryFilter.push("Analytics Tools");
  if (q.includes("accessor")) categoryFilter.push("Accessories");

  let preset: SqlPreset = "category";
  if (q.includes("margin") || q.includes("profit")) {
    preset = "margin";
  } else if (q.includes("quarter") || q.includes("trend") || q.includes("q1") || q.includes("q2") || q.includes("q3") || q.includes("q4") || q.includes("month") || q.includes("time")) {
    preset = "monthly";
  } else if (q.includes("product") || q.includes("top") || q.includes("best") || q.includes("rank")) {
    preset = "segment";
  }

  const parts: string[] = [`preset=${preset}`];
  if (region !== "ALL") parts.push(`region='${region}'`);
  if (categoryFilter.length > 0) parts.push(`categories=[${categoryFilter.join(", ")}]`);

  return {
    preset,
    region,
    categoryFilter: categoryFilter.length > 0 ? categoryFilter : null,
    note: `Parsed intent → ${parts.join(" · ")}`,
  };
}

export function executeSqlQuery(
  preset: SqlPreset,
  region: RegionFilter,
  categoryFilter: SalesRecord["category"][] | null = null
): QueryExecution {
  let filtered = region === "ALL" ? SAMPLE_SALES : SAMPLE_SALES.filter((r) => r.region === region);
  if (categoryFilter && categoryFilter.length > 0) {
    filtered = filtered.filter((r) => categoryFilter.includes(r.category));
  }

  const whereParts: string[] = [];
  if (region !== "ALL") whereParts.push(`r.region = '${region}'`);
  if (categoryFilter && categoryFilter.length > 0) {
    const quoted = categoryFilter.map((c) => `'${c}'`).join(", ");
    whereParts.push(`p.category IN (${quoted})`);
  }
  const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join("\n  AND ")}\n` : "";

  if (preset === "category") {
    const map = new Map<string, QueryResultRow>();
    filtered.forEach((r) => {
      const cur = map.get(r.category) || { label: r.category, orders: 0, units: 0, value: 0 };
      cur.orders += 1;
      cur.units += r.units;
      cur.value += r.units * r.unitPrice;
      map.set(r.category, cur);
    });
    const rows = Array.from(map.values()).sort((a, b) => b.value - a.value);
    const leader = rows[0];
    return {
      preset,
      region,
      valueUnit: "inr",
      chartTitle: "Revenue by Category",
      sourceCount: filtered.length,
      summary: leader
        ? `${leader.label} leads with ${formatINR(leader.value)} across ${leader.orders} orders.`
        : "No records matched your filter criteria.",
      sql: `-- Aggregate revenue & average order value by category
SELECT p.category,
       COUNT(s.order_id) AS orders,
       SUM(s.units) AS total_units,
       SUM(s.units * p.unit_price) AS revenue
FROM fact_sales s
JOIN dim_product p ON s.product_id = p.product_id
JOIN dim_region r  ON s.region_id  = r.region_id
${whereClause}GROUP BY p.category
ORDER BY revenue DESC;`,
      columns: [
        { key: "label", label: "Category" },
        { key: "orders", label: "Orders", num: true },
        { key: "units", label: "Units Sold", num: true },
        { key: "value", label: "Revenue (INR)", num: true },
        { key: "avg", label: "Avg / Order", num: true },
      ],
      rows,
    };
  }

  if (preset === "monthly") {
    const order: SalesRecord["quarter"][] = ["Q1", "Q2", "Q3", "Q4"];
    const map = new Map<string, QueryResultRow>(
      order.map((q) => [q, { label: q, orders: 0, units: 0, value: 0 }])
    );
    filtered.forEach((r) => {
      const cur = map.get(r.quarter)!;
      cur.orders += 1;
      cur.units += r.units;
      cur.value += r.units * r.unitPrice;
    });
    const rows = order.map((q) => map.get(q)!).filter((r) => r.orders > 0);
    const peak = [...rows].sort((a, b) => b.value - a.value)[0];
    return {
      preset,
      region,
      valueUnit: "inr",
      chartTitle: "Quarterly Revenue Trend",
      sourceCount: filtered.length,
      summary: peak
        ? `Peak momentum hit in ${peak.label} with ${formatINR(peak.value)} revenue.`
        : "No quarterly data matched your filter.",
      sql: `-- Quarterly revenue momentum & order volume
SELECT d.quarter,
       COUNT(s.order_id) AS orders,
       SUM(s.units) AS total_units,
       SUM(s.units * p.unit_price) AS revenue
FROM fact_sales s
JOIN dim_product p ON s.product_id = p.product_id
JOIN dim_region r  ON s.region_id  = r.region_id
JOIN dim_date d    ON s.date_id    = d.date_id
${whereClause}GROUP BY d.quarter
ORDER BY d.quarter ASC;`,
      columns: [
        { key: "label", label: "Quarter" },
        { key: "orders", label: "Orders", num: true },
        { key: "units", label: "Units Sold", num: true },
        { key: "value", label: "Revenue (INR)", num: true },
      ],
      rows,
    };
  }

  if (preset === "margin") {
    const map = new Map<string, QueryResultRow & { marginSum: number }>();
    filtered.forEach((r) => {
      const cur = map.get(r.product) || {
        label: r.product,
        secondary: r.category,
        orders: 0,
        units: 0,
        value: 0,
        marginSum: 0,
      };
      cur.orders += 1;
      cur.units += r.units;
      cur.marginSum += r.marginPct;
      cur.value = cur.marginSum / cur.orders;
      map.set(r.product, cur);
    });
    const rows = Array.from(map.values())
      .map(({ marginSum: _, ...rest }) => ({ ...rest, value: Number(rest.value.toFixed(1)), marginPct: Number(rest.value.toFixed(1)) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
    const best = rows[0];
    return {
      preset,
      region,
      valueUnit: "pct",
      chartTitle: "Products by Average Gross Margin %",
      sourceCount: filtered.length,
      summary: best
        ? `${best.label} (${best.secondary}) delivers the highest margin at ${best.value}%.`
        : "No product margin rows matched.",
      sql: `-- Rank products by average gross margin percentage
SELECT p.product_name,
       p.category,
       SUM(s.units) AS units_sold,
       ROUND(AVG(s.margin_pct), 1) AS avg_margin_pct
FROM fact_sales s
JOIN dim_product p ON s.product_id = p.product_id
JOIN dim_region r  ON s.region_id  = r.region_id
${whereClause}GROUP BY p.product_name, p.category
ORDER BY avg_margin_pct DESC
LIMIT 6;`,
      columns: [
        { key: "label", label: "Product" },
        { key: "secondary", label: "Category" },
        { key: "units", label: "Units Sold", num: true },
        { key: "value", label: "Avg Margin %", num: true },
      ],
      rows,
    };
  }

  // Top products by revenue ("segment")
  const map = new Map<string, QueryResultRow>();
  filtered.forEach((r) => {
    const cur = map.get(r.product) || { label: r.product, secondary: r.category, orders: 0, units: 0, value: 0 };
    cur.orders += 1;
    cur.units += r.units;
    cur.value += r.units * r.unitPrice;
    map.set(r.product, cur);
  });
  const rows = Array.from(map.values()).sort((a, b) => b.value - a.value).slice(0, 5);
  const top = rows[0];
  return {
    preset,
    region,
    valueUnit: "inr",
    chartTitle: "Top Products by Revenue",
    sourceCount: filtered.length,
    summary: top
      ? `${top.label} ranks #1 generating ${formatINR(top.value)} from ${top.units} units.`
      : "No products matched.",
    sql: `-- Top 5 products ranked by total revenue
SELECT p.product_name,
       p.category,
       SUM(s.units) AS units_sold,
       SUM(s.units * p.unit_price) AS revenue
FROM fact_sales s
JOIN dim_product p ON s.product_id = p.product_id
JOIN dim_region r  ON s.region_id  = r.region_id
${whereClause}GROUP BY p.product_name, p.category
ORDER BY revenue DESC
LIMIT 5;`,
    columns: [
      { key: "label", label: "Product" },
      { key: "secondary", label: "Category" },
      { key: "units", label: "Units Sold", num: true },
      { key: "value", label: "Revenue (INR)", num: true },
    ],
    rows,
  };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function highlightSQL(sql: string): string {
  const keywords =
    /\b(SELECT|FROM|JOIN|INNER|LEFT|ON|WHERE|GROUP BY|ORDER BY|DESC|ASC|AS|COUNT|SUM|ROUND|AVG|DISTINCT|LIMIT|CREATE TABLE|PRIMARY KEY|FOREIGN KEY|REFERENCES|INT|VARCHAR|DECIMAL|DATE|NOT NULL|AUTO_INCREMENT|AND|IN)\b/g;
  return escapeHtml(sql)
    .replace(/(--[^\n]*)/g, '<span class="tok-cmt">$1</span>')
    .replace(/('[^']*')/g, '<span class="tok-str">$1</span>')
    .replace(keywords, (m) => {
      if (/^(COUNT|SUM|ROUND|AVG)$/.test(m)) return `<span class="tok-fn">${m}</span>`;
      return `<span class="tok-kw">${m}</span>`;
    })
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
}

export function highlightPython(code: string): string {
  return code
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("#")) {
        return `<span class="tok-cmt">${escapeHtml(line)}</span>`;
      }
      return escapeHtml(line)
        .replace(/('[^']*'|"[^"]*")/g, '<span class="tok-str">$1</span>')
        .replace(/\b(import|as|from|for|in|return|print|True|False)\b/g, '<span class="tok-kw">$1</span>')
        .replace(
          /\b(histplot|heatmap|scatterplot|title|xlabel|ylabel|tight_layout|show|corr|groupby|agg|describe|read_csv)\b/g,
          '<span class="tok-fn">$1</span>'
        )
        .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    })
    .join("\n");
}

export function downloadVCard(): void {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Patel;Meet;;;",
    "FN:Meet Patel",
    "TITLE:Data Analyst",
    "TEL;TYPE=CELL:+919904583634",
    "EMAIL;TYPE=INTERNET:patelmeet6115@gmail.com",
    "ADR;TYPE=HOME:;;Khambhat;Gujarat;;India",
    "URL:https://github.com/meetpatelpc",
    "URL:https://linkedin.com/in/meet-patel-938a16343",
    "NOTE:Data Analyst pursuing M.Sc. (IT) at CMPICA, CHARUSAT. Skills: SQL (MySQL), Python, Power BI, MongoDB, Matplotlib, Seaborn.",
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Meet_Patel_Data_Analyst.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
