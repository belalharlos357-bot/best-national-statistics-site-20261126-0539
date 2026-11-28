// Number and percentage formatting for Japan in Figures. All output is
// plain text; no locale guessing, so the site reads the same everywhere.

export function millions(n) {
  return (n / 1e6).toFixed(1);
}

export function thousands(n) {
  return n.toLocaleString("en-US");
}

export function yenTrillions(n) {
  return "¥" + n.toFixed(1) + " trillion";
}

export function dollars(n) {
  return "$" + n.toLocaleString("en-US");
}

export function dollarsT(n) {
  return "$" + n.toFixed(2) + " trillion";
}

export function pct(n, digits = 1) {
  return n.toFixed(digits) + "%";
}

export function signed(n) {
  return (n > 0 ? "+" : "") + n.toLocaleString("en-US");
}

export function signedPct(n) {
  return (n > 0 ? "+" : "") + n.toFixed(1) + "%";
}

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
