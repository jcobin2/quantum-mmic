// Add verified products here. Fields: partNumber, type, minGHz, maxGHz,
// and optional name and datasheet (PDF filename from the datasheets folder).
// Use 0 for DC, or null for an unspecified endpoint.
const products = [
  {
    partNumber: "QMMIC-LPF133",
    type: "Cryogenic filter",
    name: "Low-pass filter",
    minGHz: 0,
    maxGHz: 13.3,
    datasheet: "QMMIC-LPF133.pdf",
  },
];
const productTypes = ["Cryogenic attenuator", "Cryogenic filter"];
const form = document.querySelector("#filters");
const search = document.querySelector("#search");
const type = document.querySelector("#type");
const frequency = document.querySelector("#frequency");
const results = document.querySelector("#results");
const status = document.querySelector("#status");
const generalQuote = document.querySelector("#general-quote");

function band(product) {
  const { minGHz, maxGHz } = product;
  if (!Number.isFinite(minGHz) || !Number.isFinite(maxGHz)) return "";
  return minGHz === 0 ? `DC–${maxGHz} GHz` : `${minGHz}–${maxGHz} GHz`;
}

function addOptions(select, values) {
  for (const value of new Set(values.filter(Boolean))) select.add(new Option(value, value));
}

addOptions(type, [...productTypes, ...products.map(product => product.type)]);
addOptions(frequency, [...products].sort((a, b) => a.minGHz - b.minGHz || a.maxGHz - b.maxGHz).map(band));

const normalizePart = value => value.toUpperCase().replace(/[^A-Z0-9]/g, "");
function quoteLink(part = "", productType = "", range = "") {
  const subject = part ? `Quote request: ${part}` : "Quantum MMIC quote request";
  const body = `Hello Quantum MMIC,\n\nI'd like to request a quote.\n\nPart number: ${part}\nProduct type: ${productType}\nFrequency range: ${range}\nQuantity: \n\nThank you.`;
  return `mailto:sales@quantum-mmic.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function render() {
  const part = search.value.trim();
  const query = normalizePart(part);
  const matches = products.filter(product =>
    (!part || (query && normalizePart(product.partNumber).includes(query))) &&
    (!type.value || product.type === type.value) &&
    (!frequency.value || band(product) === frequency.value)
  );
  results.replaceChildren();
  generalQuote.href = quoteLink(part, type.value, frequency.value);
  status.textContent = !products.length ? "Part listings aren’t available online yet. You can still request a quote below."
    : matches.length ? `${matches.length} ${matches.length === 1 ? "part" : "parts"} found`
    : "No matching parts. Try a different search or clear the filters.";
  for (const product of matches) {
    const card = document.createElement("li");
    card.className = "product";
    const heading = document.createElement("h2");
    heading.textContent = product.partNumber;
    const details = document.createElement("p");
    details.textContent = [product.name, product.type, band(product) || "Frequency range on request"].filter(Boolean).join(" · ");
    const quote = document.createElement("a");
    quote.className = "button";
    quote.textContent = "Request a quote";
    quote.setAttribute("aria-label", `Request a quote for ${product.partNumber}`);
    quote.href = quoteLink(product.partNumber, product.type, band(product));
    card.append(heading, details, quote);
    const filename = product.datasheet;
    if (typeof filename === "string" && /^[a-z0-9][a-z0-9_. -]*\.pdf$/i.test(filename)) {
      const datasheet = document.createElement("a");
      datasheet.className = "button secondary";
      datasheet.textContent = "View datasheet (PDF)";
      datasheet.setAttribute("aria-label", `View datasheet for ${product.partNumber} (PDF)`);
      datasheet.href = `./datasheets/${encodeURIComponent(filename)}`;
      card.append(datasheet);
    }
    results.append(card);
  }
}

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("reset", () => setTimeout(render, 0));
render();
