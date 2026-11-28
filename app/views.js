// Page renderers for Japan in Figures. Each function returns an HTML string
// for one hash route. All figures come from data.js; every figure on a page
// carries its source and year in the footnote under it.

import {
  POPULATION, CENSUS, AGE_MIX, VITAL, ECONOMY, SECTORS, UNEMPLOYMENT,
  TRADE, HEALTH, PISA, EDUCATION, PREFECTURES, REGIONS, SOURCES, META,
} from "./data.js";
import { millions, thousands, yenTrillions, dollars, dollarsT, pct, signed, signedPct, esc } from "./format.js";
import { lineChart, barChart, hbarChart, donut, groupedBars } from "./charts.js";

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statCard(value, label, sub) {
  return `<div class="card"><div class="stat-value">${value}</div><div class="stat-label">${label}</div><div class="stat-sub">${sub}</div></div>`;
}

// --- Overview -------------------------------------------------------------
export function renderOverview() {
  const censusPoints = CENSUS.map((c) => ({ x: String(c.year), y: c.total / 1000 }));
  return `
  <section class="hero">
    <p class="kicker">NATIONAL STATISTICS &middot; JAPAN &middot; UPDATED ${META.updated.toUpperCase()}</p>
    <h1>Japan in figures.</h1>
    <p class="lede">123.8 million people, the world&rsquo;s fourth-largest economy, and the
    oldest population on earth. Every figure on this site is checked against
    the source named beside it &mdash; nothing is estimated here, and nothing
    is left undated.</p>
  </section>

  <section class="grid-3">
    ${statCard("123.8M", "Population", "1 Oct 2024 &middot; Statistics Bureau")}
    ${statCard("$4.21T", "Nominal GDP", "2024 &middot; IMF World Economic Outlook")}
    ${statCard("$33,963", "GDP per person", "2024 &middot; IMF World Economic Outlook")}
    ${statCard("84.0 years", "Life expectancy", "2023 &middot; World Bank")}
    ${statCard("2.5%", "Unemployment", "2024 average &middot; Labour Force Survey")}
    ${statCard("1.15", "Children per woman", "2024 &middot; MHLW Vital Statistics")}
  </section>

  <section class="panel">
    <h2>Seventy-four years of population</h2>
    <p class="panel-sub">Total population, millions. Census counts to 2020; 2024 is the
    Statistics Bureau&rsquo;s estimate. The peak was 128.1 million in 2008.</p>
    ${lineChart(censusPoints, { yLabel: (v) => v.toFixed(0) + "M" })}
    ${sourceNote("Statistics Bureau of Japan, Population Census and Population Estimates.")}
  </section>

  <section class="panel">
    <h2>Three numbers that define Japan now</h2>
    <ol class="insights">
      <li><strong>4.3 million fewer people than the peak.</strong> The population
      topped out at 128.1 million in 2008 and stood at 123.8 million on
      1 October 2024 &mdash; down 550,000 in a single year.</li>
      <li><strong>Nearly one person in three is 65 or older.</strong> The 65+
      share reached 29.3% in 2024, the highest of any large country; the
      0&ndash;14 share is 11.1%.</li>
      <li><strong>Exports hit a record, and still lost money.</strong> Exports
      reached &yen;107.9 trillion in 2024, the highest since comparable
      records began in 1979 &mdash; yet imports of &yen;112.4 trillion left a
      &yen;5.3 trillion deficit, the fourth straight year in the red.</li>
    </ol>
  </section>

  <section class="panel">
    <h2>Latest updates</h2>
    <ul class="updates">
      <li><span class="date">2024</span> Births fell below 700,000 for the first time on record
      (686,061), and the fertility rate hit a record low of 1.15.</li>
      <li><span class="date">2024</span> Exports to the United States grew to &yen;21.3 trillion,
      the largest export destination for the third year running.</li>
      <li><span class="date">2024</span> The unemployment rate averaged 2.5%, down from
      2.6% in 2023 &mdash; the lowest since 2019.</li>
      <li><span class="date">2023</span> Health spending was 10.7% of GDP ($3,638 per person),
      against an OECD average of 9.2%.</li>
    </ul>
    ${sourceNote("Ministry of Finance; Ministry of Health, Labour and Welfare; Statistics Bureau; World Bank.")}
  </section>`;
}

// --- Population -----------------------------------------------------------
function stackedAgeBar(row) {
  const seg = (v, color, label) =>
    `<span class="seg" style="width:${v}%;background:${color}" title="${label}: ${v}%"></span>`;
  return `<div class="age-row">
    <div class="age-year">${row.year}</div>
    <div class="age-bar">${seg(row.young, "#2e5fa3", "Aged 0–14")}${seg(row.working, "#0f766e", "Aged 15–64")}${seg(row.old, "#bf3f2b", "Aged 65+")}</div>
    <div class="age-vals">${row.young}% &middot; ${row.working}% &middot; ${row.old}%</div>
  </div>`;
}

export function renderPopulation(ui) {
  const tab = ui.popTab || "total";
  const tabs = `<div class="tabs" role="tablist">
    <button data-pop-tab="total" class="${tab === "total" ? "on" : ""}" role="tab">Total population</button>
    <button data-pop-tab="age" class="${tab === "age" ? "on" : ""}" role="tab">Age mix</button>
    <button data-pop-tab="vital" class="${tab === "vital" ? "on" : ""}" role="tab">Births &amp; fertility</button>
  </div>`;
  let body = "";
  if (tab === "total") {
    const points = CENSUS.map((c) => ({ x: String(c.year), y: c.total / 1000 }));
    const rows = CENSUS.map((c) =>
      `<tr><td>${c.year}${c.estimate ? " *" : ""}</td><td>${(c.total / 1000).toFixed(3)}</td></tr>`).join("");
    body = `
    <section class="panel">
      <h2>Population, 1950&ndash;2024</h2>
      <p class="panel-sub">Millions. The post-war boom, the 2008 peak, and sixteen years of decline.</p>
      ${lineChart(points, { yLabel: (v) => v.toFixed(0) + "M" })}
      ${sourceNote("Statistics Bureau of Japan, Population Census and Population Estimates.")}
    </section>
    <section class="panel">
      <h2>Census counts</h2>
      <table class="data-table"><thead><tr><th>Year</th><th>Population (millions)</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p class="source">* 2024 is an estimate (1 October), not a census count. Census years are exact counts.</p>
    </section>`;
  } else if (tab === "age") {
    const latest = AGE_MIX[AGE_MIX.length - 1];
    body = `
    <section class="panel">
      <h2>How the age mix changed</h2>
      <p class="panel-sub">Share of the population aged 0&ndash;14, 15&ndash;64 and 65+:
      <span class="legend"><i style="background:#2e5fa3"></i>0&ndash;14</span>
      <span class="legend"><i style="background:#0f766e"></i>15&ndash;64</span>
      <span class="legend"><i style="background:#bf3f2b"></i>65+</span></p>
      ${AGE_MIX.map(stackedAgeBar).join("")}
      <div class="donut-wrap">
        ${donut([
          { label: "0–14", value: latest.young, color: "#2e5fa3" },
          { label: "15–64", value: latest.working, color: "#0f766e" },
          { label: "65+", value: latest.old, color: "#bf3f2b" },
        ], { centreTop: "29.3%", centreBottom: "aged 65+ in 2024" })}
        <div class="donut-side">
          <p>In 1950, one Japanese person in twenty was 65 or older. In 2024 it is
          nearly one in three &mdash; 36.3 million people &mdash; while children
          under 15 are 11.1% of the population, down from 35.4% in 1950.</p>
          <p>The working-age share (15&ndash;64) is 59.6%, the same as in 1950, but it
          now supports more than twice as many older people per worker.</p>
        </div>
      </div>
      ${sourceNote("Statistics Bureau of Japan, Population Estimates, 1 October 2024; Statistical Handbook of Japan.")}
    </section>`;
  } else {
    const rows = [...VITAL].reverse().map((v) =>
      `<tr><td>${v.year}</td><td>${thousands(v.births)}</td><td>${v.deaths ? thousands(v.deaths) : "&mdash;"}</td><td>${v.tfr.toFixed(2)}</td></tr>`).join("");
    body = `
    <section class="panel">
      <h2>Births, deaths and fertility</h2>
      <p class="panel-sub">The fertility rate has fallen every year since 2015. In 2024,
      686,061 babies were born &mdash; the first year below 700,000 &mdash;
      against about 1.62 million deaths.</p>
      ${barChart(VITAL.map((v) => ({ label: String(v.year).slice(2), value: v.tfr, color: "#bf3f2b" })), { valueLabel: (v) => v.toFixed(2) })}
      <table class="data-table"><thead><tr><th>Year</th><th>Births</th><th>Deaths</th><th>Children per woman</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p class="source">Deaths for 2024 are the preliminary count, shown rounded. Source:
      Ministry of Health, Labour and Welfare, Vital Statistics of Japan.</p>
    </section>`;
  }
  return `
  <section class="hero slim">
    <p class="kicker">POPULATION</p>
    <h1>A shrinking, ageing country.</h1>
    <p class="lede">123.8 million people on 1 October 2024, down 550,000 on the year
    before. The census series below runs from the first post-war count to
    the latest estimate.</p>
  </section>
  <section class="grid-3">
    ${statCard("123.8M", "Total population", "1 Oct 2024, down 0.4% on the year")}
    ${statCard("29.3%", "Aged 65 and over", "36.3 million people, 2024")}
    ${statCard("1.15", "Fertility rate", "Record low, 9th straight annual fall")}
  </section>
  ${tabs}${body}`;
}

// --- Economy --------------------------------------------------------------
export function renderEconomy() {
  const unemp = UNEMPLOYMENT.map((u) => ({ label: String(u.year), value: u.rate }));
  const dests = TRADE.destinations.filter((d) => d.name !== "Asia (all)")
    .map((d) => ({ label: d.name, value: d.value }));
  return `
  <section class="hero slim">
    <p class="kicker">ECONOMY</p>
    <h1>The world&rsquo;s fourth-largest economy.</h1>
    <p class="lede">Nominal GDP of $4.21 trillion in 2024 &mdash; behind the United States,
    China and Germany &mdash; with growth of just 0.1% and consumer prices
    up 2.7%.</p>
  </section>
  <section class="grid-3">
    ${statCard("$4.21T", "Nominal GDP", "¥609.3 trillion, 2024 &middot; IMF / Cabinet Office")}
    ${statCard("$6.77T", "GDP at PPP", "$54,677 per person, 2024 &middot; IMF")}
    ${statCard("251.7%", "Government debt", "Share of GDP, 2024 &middot; IMF")}
    ${statCard("+0.1%", "Real GDP growth", "2024 &middot; Cabinet Office")}
    ${statCard("+2.7%", "Consumer prices", "2024 average &middot; IMF")}
    ${statCard("2.5%", "Unemployment", "2024 average &middot; Labour Force Survey")}
  </section>
  <section class="panel">
    <h2>What the economy makes</h2>
    <p class="panel-sub">Value added as a share of GDP, 2023. Services dominate; agriculture
    is under 1%.</p>
    <div class="donut-wrap">
      ${donut(SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: ["#0f766e", "#2e5fa3", "#bf3f2b"][i] })),
        { centreTop: "69.8%", centreBottom: "services share, 2023" })}
      <div class="donut-side">
        <ul class="key-list">
          ${SECTORS.map((s, i) => `<li><i style="background:${["#0f766e", "#2e5fa3", "#bf3f2b"][i]}"></i><strong>${s.name}</strong> &mdash; ${s.share}% of GDP</li>`).join("")}
        </ul>
        <p class="fine">The three shares sum to 99.3%; the rest is rounding and
        unallocated items, as the World Bank notes for this series.</p>
      </div>
    </div>
    ${sourceNote("World Bank, World Development Indicators, 2023.")}
  </section>
  <section class="panel">
    <h2>Unemployment, 2014&ndash;2024</h2>
    <p class="panel-sub">Annual average, % of the labour force. Down from 3.6% in 2014 and
    2.6% in 2023 &mdash; the lowest since 2019.</p>
    ${barChart(unemp, { valueLabel: (v) => v.toFixed(1) + "%" })}
    ${sourceNote("Statistics Bureau of Japan, Labour Force Survey (long-term series).")}
  </section>
  <section class="panel">
    <h2>Trade in 2024: record exports, fourth straight deficit</h2>
    <div class="grid-3">
      ${statCard("¥107.9T", "Exports", "+6.2% on 2023 &mdash; a record high")}
      ${statCard("¥112.4T", "Imports", "+1.8% on 2023")}
      ${statCard("−¥5.3T", "Trade balance", "Deficit, 4th year running")}
    </div>
    <h3>Where exports go</h3>
    ${hbarChart(dests, { valueLabel: (v) => "¥" + v.toFixed(1) + "T" })}
    <p class="panel-sub">Exports to Asia as a whole were &yen;56.9 trillion &mdash; more than
    half of all exports. The United States is the largest single destination.</p>
    <h3>What sells</h3>
    <ul class="key-list">
      <li><strong>Motor vehicles</strong> &mdash; &yen;17.9 trillion, a record high (+3.7%).</li>
      <li><strong>Semiconductor manufacturing equipment</strong> &mdash; &yen;4.5 trillion, up 27.2% on 2023.</li>
      <li><strong>Imports from China</strong> &mdash; &yen;25.3 trillion, the largest import source; from the United States, &yen;12.7 trillion.</li>
    </ul>
    ${sourceNote("Ministry of Finance, Trade Statistics of Japan, calendar 2024 (preliminary, 23 January 2025).")}
  </section>`;
}

// --- Health & education ---------------------------------------------------
export function renderHealth() {
  const pisa = PISA.map((p) => ({ label: p.subject, a: p.japan, b: p.oecd }));
  return `
  <section class="hero slim">
    <p class="kicker">HEALTH &amp; EDUCATION</p>
    <h1>The longest lives, the top of the class.</h1>
    <p class="lede">Life expectancy of 84.0 years &mdash; the highest in the G7
    &mdash; and school results that rose while the OECD average fell.</p>
  </section>
  <section class="grid-3">
    ${statCard("84.0 yrs", "Life expectancy", "2023 &middot; World Bank")}
    ${statCard("87.1 / 81.1", "Women / men", "Years at birth, 2023 &middot; MHLW")}
    ${statCard("10.7%", "Health spending", "Share of GDP, 2023 &middot; World Bank")}
    ${statCard("$3,638", "Health spending", "Per person, 2023 &middot; World Bank")}
    ${statCard("66%", "Tertiary degrees", "Aged 25&ndash;34, 2024 &middot; OECD")}
    ${statCard("536 / 516 / 547", "PISA 2022", "Maths / reading / science &middot; OECD")}
  </section>
  <section class="panel">
    <h2>Life expectancy: 84.0 years</h2>
    <p class="panel-sub">At birth, 2023. Japanese women live longer than women anywhere else
    the Ministry of Health compares (87.1 years); men live 81.1 years.</p>
    <div class="split-bar"><span style="width:48.4%;background:#2e5fa3">Men 81.1</span><span style="width:51.6%;background:#bf3f2b">Women 87.1</span></div>
    <p>Health spending is 10.7% of GDP &mdash; above the OECD average of 9.2%,
    but well below the United States (16.7%) &mdash; for the world&rsquo;s
    longest lives. National medical expenses reached a record &yen;48.1
    trillion in fiscal 2023.</p>
    ${sourceNote("World Bank, World Development Indicators 2023; OECD Health at a Glance 2023; MHLW Abridged Life Tables 2023.")}
  </section>
  <section class="panel">
    <h2>PISA 2022: Japan vs the OECD average</h2>
    <p class="panel-sub">Mean scores for 15-year-olds. Japan improved in all three subjects
    from 2018 while the OECD average fell in all three.</p>
    ${groupedBars(pisa, { valueLabel: (v) => String(v) })}
    <p class="panel-sub"><span class="legend"><i style="background:#bf3f2b"></i>Japan</span>
    <span class="legend"><i style="background:#e8ddc8;border:1px solid #b9ad8d"></i>OECD average</span></p>
    <p>Japan ranks 5th in mathematics, 2nd in reading and 2nd in science among
    all 81 participating economies &mdash; and 1st in science among OECD
    members. About 6,000 students in 183 schools took the test.</p>
    ${sourceNote("OECD, PISA 2022 Database, Volume I.")}
  </section>
  <section class="panel">
    <h2>Degrees: two in three young adults</h2>
    <p class="panel-sub">Share with a tertiary qualification, 2024.</p>
    ${groupedBars([
      { label: "Aged 25–34", a: EDUCATION.tertiary25to34, b: EDUCATION.oecd25to34 },
      { label: "Aged 25–64", a: EDUCATION.tertiary25to64, b: EDUCATION.oecd25to64 },
    ], { valueLabel: (v) => v + "%" })}
    <p class="panel-sub"><span class="legend"><i style="background:#bf3f2b"></i>Japan</span>
    <span class="legend"><i style="background:#e8ddc8;border:1px solid #b9ad8d"></i>OECD average</span></p>
    <p>Tertiary attainment among 25&ndash;34-year-olds rose from 62% in 2019 to
    66% in 2024, one of the five highest rates in the OECD. Among all adults
    aged 25&ndash;64 the rate is 57%, against an OECD average of 42%.</p>
    ${sourceNote("OECD, Education at a Glance 2025, Japan country note.")}
  </section>`;
}

// --- Regions --------------------------------------------------------------
function prefectureRows(list) {
  return list.map((p, i) => {
    const share = ((p.pop / 123802) * 100).toFixed(2);
    const chg = p.change > 0 ? `+${p.change}` : String(p.change);
    const cls = p.change > 0 ? "up" : "down";
    return `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.region}</td><td>${thousands(p.pop)}</td><td class="${cls}">${chg}</td><td>${share}%</td></tr>`;
  }).join("");
}

export function renderRegions(ui) {
  const q = (ui.regionQuery || "").trim().toLowerCase();
  const region = ui.regionFilter || "All";
  const sort = ui.regionSort || { key: "pop", dir: -1 };
  let list = [...PREFECTURES];
  if (region !== "All") list = list.filter((p) => p.region === region);
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
  const key = sort.key;
  list.sort((a, b) => {
    if (key === "name") return sort.dir * a.name.localeCompare(b.name);
    if (key === "region") return sort.dir * a.region.localeCompare(b.region);
    return sort.dir * (a[key] - b[key]);
  });
  const top10 = [...PREFECTURES].slice(0, 10).map((p) => ({ label: p.name, value: p.pop / 1000 }));
  const arrow = (k) => (sort.key === k ? (sort.dir === 1 ? " ▲" : " ▼") : "");
  return `
  <section class="hero slim">
    <p class="kicker">REGIONS</p>
    <h1>47 prefectures, one crowded coast.</h1>
    <p class="lede">Tokyo alone holds 14.18 million people &mdash; more than the bottom
    15 prefectures combined. Only two prefectures grew in 2024: Tokyo and
    Saitama.</p>
  </section>
  <section class="panel">
    <h2>The ten largest prefectures</h2>
    <p class="panel-sub">Population, millions, 1 October 2024.</p>
    ${hbarChart(top10, { valueLabel: (v) => v.toFixed(2) + "M" })}
    ${sourceNote("Statistics Bureau of Japan, Population Estimates, 1 October 2024.")}
  </section>
  <section class="panel">
    <h2>All 47 prefectures</h2>
    <p class="panel-sub">Population in thousands, 1 October 2024. Click a column heading to
    sort; use the search box or the region buttons to narrow the list.</p>
    <div class="controls">
      <input id="region-search" type="search" placeholder="Search a prefecture…" value="${esc(ui.regionQuery || "")}" aria-label="Search prefectures">
      <div class="chips">
        ${["All", ...REGIONS].map((r) =>
          `<button data-region="${r}" class="${region === r ? "on" : ""}">${r}</button>`).join("")}
      </div>
    </div>
    <p class="result-count">${list.length} of 47 prefectures shown</p>
    <div class="table-wrap"><table class="data-table sortable">
      <thead><tr>
        <th>#</th>
        <th data-sort="name">Prefecture${arrow("name")}</th>
        <th data-sort="region">Region${arrow("region")}</th>
        <th data-sort="pop">Population (thousands)${arrow("pop")}</th>
        <th data-sort="change">Change vs 2023 (thousands)${arrow("change")}</th>
        <th>Share of Japan</th>
      </tr></thead>
      <tbody>${prefectureRows(list) || `<tr><td colspan="6">No prefecture matches &ldquo;${esc(ui.regionQuery || "")}&rdquo;.</td></tr>`}</tbody>
    </table></div>
    <p class="source">Change is in thousands of people from 1 October 2023 to 1 October
    2024. Hokkaido is the largest prefecture by area (83,424 km²) and the
    ninth by population. Source: Statistics Bureau of Japan, Population
    Estimates.</p>
  </section>`;
}

// --- About the data -------------------------------------------------------
export function renderAbout() {
  return `
  <section class="hero slim">
    <p class="kicker">ABOUT THE DATA</p>
    <h1>Where every number comes from.</h1>
    <p class="lede">This site is a reader&rsquo;s guide to Japan&rsquo;s official statistics.
    It does not collect data itself, and it does not estimate: where a figure
    is a preliminary count or an estimate, the page says so.</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <table class="data-table"><thead><tr><th>Figures</th><th>Source</th><th>Year</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td><td>${s.year}</td></tr>`).join("")}</tbody></table>
  </section>
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="notes">
      <li><strong>Census vs estimate.</strong> The Population Census counts everyone
      every five years (last in 2020; the 2025 count is not yet final). Figures
      for other years are the Statistics Bureau&rsquo;s estimates as of 1 October.</li>
      <li><strong>Two GDP vintages.</strong> The IMF&rsquo;s World Economic Outlook
      (October 2026) puts 2024 nominal GDP at $4.21 trillion; the World Bank&rsquo;s
      series, on a different vintage, puts it at $4.02 trillion. This site uses
      the IMF figure and names it, so the number can be checked.</li>
      <li><strong>Preliminary trade figures.</strong> The 2024 trade totals are the
      Ministry of Finance&rsquo;s preliminary release of 23 January 2025; the
      ministry revises them later in the year.</li>
      <li><strong>What is not here.</strong> No 2025 figures yet: the 2025 census
      results and the 2025 vital statistics are still preliminary or
      unpublished. Prefecture-level GDP and prefecture fertility rates are
      published by the same sources but are not shown here.</li>
      <li><strong>Rounding.</strong> Sector shares of GDP sum to 99.3% because of
      rounding and unallocated items, as the World Bank notes. Deaths for 2024
      are shown rounded to 1.62 million from the preliminary count.</li>
    </ul>
    <p class="source">Site compiled ${META.updated}. Japan in Figures is an independent
    reader&rsquo;s guide; it is not affiliated with the Statistics Bureau of
    Japan, the IMF, the World Bank or the OECD.</p>
  </section>`;
}
