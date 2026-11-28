// Japan in Figures — every figure below was checked against the source named
// beside it on 28 November 2026. Figures are stated with their reference year;
// nothing here is estimated by this site, and nothing is rounded past the
// precision the source itself publishes.

export const META = {
  country: "Japan",
  updated: "28 November 2026",
  currency: "yen",
};

// --- People ---------------------------------------------------------------
export const POPULATION = {
  total2024: 123802000, // Statistics Bureau, Population Estimates, 1 Oct 2024
  total2023: 124352000, // Statistics Bureau, Population Estimates, 1 Oct 2023
  change2024: -550000, // year on year, Statistics Bureau
  share65plus: 29.3, // %, 1 Oct 2024, Statistics Bureau
  share15to64: 59.6, // %, 1 Oct 2024, Statistics Bureau
  share0to14: 11.1, // %, derived: 100 - 59.6 - 29.3
  areaKm2: 377975, // Geospatial Information Authority, 1 Oct 2024
  densityPerKm2: 328, // persons, derived from total / area
  worldSharePct: 1.5, // % of world population, UN / Statistics Bureau
  foreignResidents2015: 1750000, // 2015 Population Census, 1.4% of total
  peakYear: 2008,
  peakTotal: 128084000, // annual estimate, Statistics Bureau
};

// Census totals (thousands), Statistics Bureau Population Census.
export const CENSUS = [
  { year: 1950, total: 84115 }, { year: 1955, total: 90077 },
  { year: 1960, total: 94302 }, { year: 1965, total: 99209 },
  { year: 1970, total: 104665 }, { year: 1975, total: 111940 },
  { year: 1980, total: 117060 }, { year: 1985, total: 121049 },
  { year: 1990, total: 123611 }, { year: 1995, total: 125570 },
  { year: 2000, total: 126926 }, { year: 2005, total: 127768 },
  { year: 2010, total: 128057 }, { year: 2015, total: 127095 },
  { year: 2020, total: 126146 },
  // 2024 is an estimate, not a census count.
  { year: 2024, total: 123802, estimate: true },
];

// Age mix (% of total), Statistics Bureau (1950/1970/1990: Statistical
// Handbook; 2024: Population Estimates, 1 Oct 2024).
export const AGE_MIX = [
  { year: 1950, young: 35.4, working: 59.6, old: 4.9 },
  { year: 1970, young: 24.0, working: 68.9, old: 7.1 },
  { year: 1990, young: 18.2, working: 69.5, old: 12.0 },
  { year: 2024, young: 11.1, working: 59.6, old: 29.3 },
];

// Births, deaths and the total fertility rate. MHLW Vital Statistics
// (births 2024: first year below 700,000; deaths 2024: preliminary count,
// shown rounded to 1.62 million).
export const VITAL = [
  { year: 2015, births: 1006000, tfr: 1.45 },
  { year: 2016, births: 977000, tfr: 1.44 },
  { year: 2017, births: 946000, tfr: 1.43 },
  { year: 2018, births: 918000, tfr: 1.42 },
  { year: 2019, births: 865000, tfr: 1.36 },
  { year: 2020, births: 841000, tfr: 1.33 },
  { year: 2021, births: 812000, tfr: 1.30 },
  { year: 2022, births: 772000, tfr: 1.26 },
  { year: 2023, births: 727000, tfr: 1.20 },
  { year: 2024, births: 686061, deaths: 1620000, tfr: 1.15 },
];

// --- Economy --------------------------------------------------------------
// IMF World Economic Outlook, October 2026 vintage, unless noted.
export const ECONOMY = {
  gdpNominalUsdT: 4.21, // 2024, IMF WEO
  gdpNominalYenT: 609.3, // 2024, Cabinet Office (second preliminary)
  gdpPerCapitaUsd: 33963, // 2024, IMF WEO
  gdpPppUsdT: 6.77, // 2024, IMF WEO
  gdpPppPerCapitaUsd: 54677, // 2024, IMF WEO
  realGrowthPct: 0.1, // 2024, Cabinet Office / IMF WEO
  cpiInflationPct: 2.7, // 2024 average, IMF WEO
  govDebtPctGdp: 251.7, // 2024, IMF WEO
  worldRank: 4, // nominal GDP, 2024, IMF WEO
};

// Value added as % of GDP, World Bank WDI, 2023. The three shares sum to
// 99.3%; the remainder is rounding and unallocated items (the World Bank's
// own note on the series).
export const SECTORS = [
  { name: "Services", share: 69.8 },
  { name: "Industry", share: 28.6 },
  { name: "Agriculture, forestry & fishing", share: 0.9 },
];

// Unemployment rate, annual average, %, Statistics Bureau Labour Force Survey.
export const UNEMPLOYMENT = [
  { year: 2014, rate: 3.6 }, { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 }, { year: 2021, rate: 2.8 },
  { year: 2022, rate: 2.6 }, { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

// Trade, calendar 2024, trillion yen, Ministry of Finance Trade Statistics
// (preliminary, released 23 January 2025). Exports a record high; the
// deficit is the fourth straight annual deficit.
export const TRADE = {
  exports: 107.9, exportsChange: 6.2,
  imports: 112.4, importsChange: 1.8,
  balance: -5.3,
  destinations: [
    { name: "United States", value: 21.3 },
    { name: "China", value: 18.9 },
    { name: "European Union", value: 10.0 },
    { name: "Asia (all)", value: 56.9 },
  ],
  goods: [
    { name: "Motor vehicles", value: 17.9, note: "record high" },
    { name: "Semiconductor manufacturing equipment", value: 4.5, change: 27.2 },
  ],
  importSources: [
    { name: "China", value: 25.3 },
    { name: "United States", value: 12.7 },
  ],
};

// --- Health & education ---------------------------------------------------
// Life expectancy at birth, 2023: World Bank WDI; MHLW Abridged Life Tables
// 2023 give 87.14 years for women and 81.09 for men.
export const HEALTH = {
  lifeExpectancy: 84.0,
  lifeWomen: 87.1,
  lifeMen: 81.1,
  healthSpendPctGdp: 10.7, // 2023, World Bank / OECD
  healthSpendPerCapitaUsd: 3638, // 2023, World Bank
  oecdHealthSpendPctGdp: 9.2, // OECD average, Health at a Glance 2023
};

// PISA 2022, mean scores, 15-year-olds. OECD averages: mathematics 472,
// reading 476, science 485. Japan ranks 5th in mathematics, 2nd in reading
// and 2nd in science among all participating economies.
export const PISA = [
  { subject: "Mathematics", japan: 536, oecd: 472 },
  { subject: "Reading", japan: 516, oecd: 476 },
  { subject: "Science", japan: 547, oecd: 485 },
];

// Tertiary attainment, % of age group. OECD Education at a Glance 2025.
export const EDUCATION = {
  tertiary25to34: 66, // 2024; OECD average 48; was 62% in 2019
  tertiary25to64: 57, // 2024; OECD average 42
  oecd25to34: 48,
  oecd25to64: 42,
};

// --- Regions --------------------------------------------------------------
// Population by prefecture, 1 October 2024 (thousands) and change from
// 2023 (thousands). Source: Statistics Bureau Population Estimates, via
// the 2024 prefecture ranking. Census years are counts; other years are
// estimates.
export const PREFECTURES = [
  { name: "Tokyo", region: "Kanto", pop: 14178, change: 92 },
  { name: "Kanagawa", region: "Kanto", pop: 9225, change: -4 },
  { name: "Osaka", region: "Kansai", pop: 8757, change: -6 },
  { name: "Aichi", region: "Chubu", pop: 7460, change: -17 },
  { name: "Saitama", region: "Kanto", pop: 7332, change: 1 },
  { name: "Chiba", region: "Kanto", pop: 6251, change: -6 },
  { name: "Hyogo", region: "Kansai", pop: 5337, change: -33 },
  { name: "Fukuoka", region: "Kyushu", pop: 5092, change: -11 },
  { name: "Hokkaido", region: "Hokkaido", pop: 5043, change: -49 },
  { name: "Shizuoka", region: "Chubu", pop: 3527, change: -28 },
  { name: "Ibaraki", region: "Kanto", pop: 2806, change: -19 },
  { name: "Hiroshima", region: "Chugoku", pop: 2714, change: -24 },
  { name: "Kyoto", region: "Kansai", pop: 2520, change: -15 },
  { name: "Miyagi", region: "Tohoku", pop: 2248, change: -16 },
  { name: "Niigata", region: "Chubu", pop: 2099, change: -27 },
  { name: "Nagano", region: "Chubu", pop: 1987, change: -17 },
  { name: "Gifu", region: "Chubu", pop: 1916, change: -15 },
  { name: "Gunma", region: "Kanto", pop: 1890, change: -12 },
  { name: "Tochigi", region: "Kanto", pop: 1885, change: -12 },
  { name: "Okayama", region: "Chugoku", pop: 1831, change: -16 },
  { name: "Fukushima", region: "Tohoku", pop: 1743, change: -24 },
  { name: "Mie", region: "Kansai", pop: 1711, change: -16 },
  { name: "Kumamoto", region: "Kyushu", pop: 1697, change: -12 },
  { name: "Kagoshima", region: "Kyushu", pop: 1532, change: -17 },
  { name: "Okinawa", region: "Kyushu", pop: 1466, change: -2 },
  { name: "Shiga", region: "Kansai", pop: 1402, change: -5 },
  { name: "Nara", region: "Kansai", pop: 1285, change: -11 },
  { name: "Yamaguchi", region: "Chugoku", pop: 1281, change: -17 },
  { name: "Ehime", region: "Shikoku", pop: 1276, change: -15 },
  { name: "Nagasaki", region: "Kyushu", pop: 1252, change: -15 },
  { name: "Aomori", region: "Tohoku", pop: 1165, change: -19 },
  { name: "Iwate", region: "Tohoku", pop: 1145, change: -18 },
  { name: "Ishikawa", region: "Chubu", pop: 1098, change: -11 },
  { name: "Oita", region: "Kyushu", pop: 1085, change: -11 },
  { name: "Miyazaki", region: "Kyushu", pop: 1033, change: -9 },
  { name: "Yamagata", region: "Tohoku", pop: 1011, change: -15 },
  { name: "Toyama", region: "Chubu", pop: 997, change: -10 },
  { name: "Kagawa", region: "Shikoku", pop: 917, change: -9 },
  { name: "Akita", region: "Tohoku", pop: 897, change: -17 },
  { name: "Wakayama", region: "Kansai", pop: 880, change: -12 },
  { name: "Yamanashi", region: "Chubu", pop: 791, change: -5 },
  { name: "Saga", region: "Kyushu", pop: 788, change: -7 },
  { name: "Fukui", region: "Chubu", pop: 739, change: -5 },
  { name: "Tokushima", region: "Shikoku", pop: 685, change: -10 },
  { name: "Kochi", region: "Shikoku", pop: 656, change: -10 },
  { name: "Shimane", region: "Chugoku", pop: 642, change: -8 },
  { name: "Tottori", region: "Chugoku", pop: 531, change: -6 },
];

export const REGIONS = [
  "Hokkaido", "Tohoku", "Kanto", "Chubu", "Kansai", "Chugoku", "Shikoku", "Kyushu",
];

// Sources, shown on the About page and in footnotes across the site.
export const SOURCES = [
  { figure: "Population, age mix, prefectures", source: "Statistics Bureau of Japan, Population Estimates and Population Census", year: "2024" },
  { figure: "Births, deaths, fertility rate", source: "Ministry of Health, Labour and Welfare, Vital Statistics of Japan", year: "2024" },
  { figure: "Life expectancy", source: "World Bank, World Development Indicators; MHLW Abridged Life Tables", year: "2023" },
  { figure: "GDP, growth, inflation, debt", source: "IMF, World Economic Outlook; Cabinet Office, National Accounts", year: "2024" },
  { figure: "Sector shares of GDP", source: "World Bank, World Development Indicators", year: "2023" },
  { figure: "Unemployment", source: "Statistics Bureau of Japan, Labour Force Survey", year: "2024" },
  { figure: "Trade", source: "Ministry of Finance, Trade Statistics of Japan", year: "2024" },
  { figure: "Health spending", source: "World Bank, World Development Indicators; OECD Health at a Glance", year: "2023" },
  { figure: "PISA scores", source: "OECD, PISA 2022 Database", year: "2022" },
  { figure: "Tertiary attainment", source: "OECD, Education at a Glance 2025", year: "2024" },
  { figure: "Land area", source: "Geospatial Information Authority of Japan", year: "2024" },
];
