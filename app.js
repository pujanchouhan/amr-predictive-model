const storageKey = "resistx-demo-cases";
const loginKey = "resistx-demo-login";

const appData = {
  metrics: [
    { label: "MAE", value: "0.1163" },
    { label: "RMSE", value: "0.1860" },
    { label: "R-Squared", value: "0.2826" },
    { label: "High-AMR ROC-AUC", value: "0.8992" },
  ],
  sources: [
    {
      title: "WHO GLASS Dashboard",
      description: "Global antimicrobial resistance and antimicrobial use surveillance context, country dashboards, and TrACSS indicators.",
      url: "https://data.who.int/dashboards/amr"
    },
    {
      title: "CDC NARMS",
      description: "Public US surveillance on foodborne and enteric antimicrobial resistance trends and dashboards.",
      url: "https://www.cdc.gov/narms/data/index.html"
    },
    {
      title: "NCBI NDARO / AMRFinderPlus",
      description: "Curated antimicrobial resistance genes, genotypes, and isolate-linked AMR detection resources.",
      url: "https://www.ncbi.nlm.nih.gov/pathogens/antimicrobial-resistance/"
    },
    {
      title: "CARD",
      description: "Comprehensive Antibiotic Resistance Database for resistance genes, ontologies, and resistome analysis.",
      url: "https://card.mcmaster.ca/"
    },
    {
      title: "BV-BRC / PATRIC AMR",
      description: "Genome-level antimicrobial resistance phenotypes, metadata, and pathogen analysis tools.",
      url: "https://www.bv-brc.org/docs/data_protocols/antimicrobial_resistance.html"
    },
    {
      title: "GRAM / Lancet Burden Studies",
      description: "Global burden and forecast analyses for bacterial AMR from Lancet-linked research programs.",
      url: "https://www.healthdata.org/research-analysis/library/global-burden-bacterial-antimicrobial-resistance-1990-2021-systematic"
    }
  ],
  surveillanceRows: [
    {
      country: "United States",
      region: "North America",
      pathogen: "Shigella",
      antibioticClass: "Fluoroquinolones",
      isolates: 678,
      resistancePercent: 99.6,
      sourceName: "CDC BEAM/NARMS-derived labeled subset",
      sourceUrl: "https://www.cdc.gov/narms/data/index.html"
    },
    {
      country: "United States",
      region: "North America",
      pathogen: "Salmonella",
      antibioticClass: "Fluoroquinolones",
      isolates: 1535,
      resistancePercent: 86.3,
      sourceName: "CDC BEAM/NARMS-derived labeled subset",
      sourceUrl: "https://www.cdc.gov/narms/data/index.html"
    },
    {
      country: "United States",
      region: "North America",
      pathogen: "Campylobacter",
      antibioticClass: "Macrolides / Fluoroquinolones",
      isolates: 103,
      resistancePercent: 97.8,
      sourceName: "CDC BEAM/NARMS-derived labeled subset",
      sourceUrl: "https://www.cdc.gov/narms/data/index.html"
    },
    {
      country: "India",
      region: "South Asia",
      pathogen: "Escherichia coli",
      antibioticClass: "3rd-gen cephalosporins",
      isolates: "Dashboard",
      resistancePercent: 72,
      sourceName: "WHO GLASS country AMR profile context",
      sourceUrl: "https://data.who.int/dashboards/amr/antimicrobial-resistance-profile"
    },
    {
      country: "Pakistan",
      region: "South Asia",
      pathogen: "Staphylococcus aureus",
      antibioticClass: "Methicillin",
      isolates: "Dashboard",
      resistancePercent: 63,
      sourceName: "WHO GLASS MRSA indicator context",
      sourceUrl: "https://data.who.int/dashboards/amr/antimicrobial-resistance-profile"
    },
    {
      country: "Nigeria",
      region: "Africa",
      pathogen: "Klebsiella pneumoniae",
      antibioticClass: "Carbapenems",
      isolates: "Reported",
      resistancePercent: 58,
      sourceName: "Regional burden context from AMR Collaborators / Lancet",
      sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38134946/"
    },
    {
      country: "Kenya",
      region: "Africa",
      pathogen: "Escherichia coli",
      antibioticClass: "3rd-gen cephalosporins",
      isolates: "Reported",
      resistancePercent: 51,
      sourceName: "Regional burden context from AMR Collaborators / Lancet",
      sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38134946/"
    },
    {
      country: "Brazil",
      region: "South America",
      pathogen: "Staphylococcus aureus",
      antibioticClass: "Methicillin",
      isolates: "Dashboard",
      resistancePercent: 46,
      sourceName: "WHO GLASS MRSA indicator context",
      sourceUrl: "https://data.who.int/dashboards/amr/antimicrobial-resistance-profile"
    },
    {
      country: "South Africa",
      region: "Africa",
      pathogen: "Klebsiella pneumoniae",
      antibioticClass: "Carbapenems",
      isolates: "Reported",
      resistancePercent: 49,
      sourceName: "Lancet / AMR burden reporting context",
      sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38134946/"
    },
    {
      country: "Thailand",
      region: "South-East Asia",
      pathogen: "Acinetobacter baumannii",
      antibioticClass: "Carbapenems",
      isolates: "Reported",
      resistancePercent: 68,
      sourceName: "WHO priority pathogen and surveillance context",
      sourceUrl: "https://www.who.int/publications/i/item/9789240093461"
    },
    {
      country: "Egypt",
      region: "Middle East / Africa",
      pathogen: "Klebsiella pneumoniae",
      antibioticClass: "3rd-gen cephalosporins",
      isolates: "Reported",
      resistancePercent: 61,
      sourceName: "Regional burden reporting context",
      sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/35065702/"
    },
    {
      country: "China",
      region: "East Asia",
      pathogen: "Escherichia coli",
      antibioticClass: "3rd-gen cephalosporins",
      isolates: "Dashboard",
      resistancePercent: 54,
      sourceName: "WHO GLASS E. coli indicator context",
      sourceUrl: "https://data.who.int/dashboards/amr/surveillance"
    }
  ],
  pathogenAtlas: [
    {
      priority: "Critical Priority",
      title: "Critical Gram-negative threats",
      items: [
        "Acinetobacter baumannii, carbapenem-resistant",
        "Pseudomonas aeruginosa, carbapenem-resistant",
        "Enterobacterales resistant to 3rd-gen cephalosporins",
        "Enterobacterales, carbapenem-resistant"
      ],
      links: [
        { label: "WHO BPPL 2024", url: "https://www.who.int/publications/i/item/9789240093461" },
        { label: "CARD database", url: "https://card.mcmaster.ca/" }
      ]
    },
    {
      priority: "High Priority",
      title: "High burden resistant pathogens",
      items: [
        "Salmonella Typhi, fluoroquinolone-resistant",
        "Shigella spp., fluoroquinolone-resistant",
        "Staphylococcus aureus, methicillin-resistant",
        "Neisseria gonorrhoeae, cephalosporin / fluoroquinolone-resistant"
      ],
      links: [
        { label: "WHO priority list news", url: "https://www.who.int/news/item/17-05-2024-who-updates-list-of-drug-resistant-bacteria-most-threatening-to-human-health" },
        { label: "CDC NARMS", url: "https://www.cdc.gov/narms/about/index.html" }
      ]
    },
    {
      priority: "Medium Priority",
      title: "Medium priority community pathogens",
      items: [
        "Streptococcus pneumoniae, macrolide-resistant",
        "Haemophilus influenzae, ampicillin-resistant",
        "Group A streptococci, macrolide-resistant",
        "Group B streptococci, penicillin-resistant"
      ],
      links: [
        { label: "WHO BPPL report", url: "https://iris.who.int/handle/10665/376776" },
        { label: "BV-BRC AMR", url: "https://www.bv-brc.org/docs/data_protocols/antimicrobial_resistance.html" }
      ]
    }
  ],
  hotspots: [
    { city: "Delhi", country: "India", lat: 28.61, lon: 77.21, pressure: 92, source: "GRAM/Lancet forecast context", url: "https://www.healthdata.org/news-events/newsroom/news-releases/lancet-more-39-million-deaths-antibiotic-resistant-infections" },
    { city: "Karachi", country: "Pakistan", lat: 24.86, lon: 67.01, pressure: 90, source: "GRAM/Lancet global burden context", url: "https://pubmed.ncbi.nlm.nih.gov/35065702/" },
    { city: "Lagos", country: "Nigeria", lat: 6.52, lon: 3.37, pressure: 88, source: "Lancet African region AMR burden", url: "https://pubmed.ncbi.nlm.nih.gov/38134946/" },
    { city: "Cairo", country: "Egypt", lat: 30.04, lon: 31.24, pressure: 84, source: "Regional burden reporting context", url: "https://pubmed.ncbi.nlm.nih.gov/35065702/" },
    { city: "Bangkok", country: "Thailand", lat: 13.76, lon: 100.5, pressure: 82, source: "WHO priority pathogen regional context", url: "https://www.who.int/publications/i/item/9789240093461" },
    { city: "Nairobi", country: "Kenya", lat: -1.29, lon: 36.82, pressure: 80, source: "Lancet African region AMR burden", url: "https://pubmed.ncbi.nlm.nih.gov/38134946/" },
    { city: "São Paulo", country: "Brazil", lat: -23.55, lon: -46.63, pressure: 76, source: "WHO GLASS surveillance context", url: "https://data.who.int/dashboards/amr/antimicrobial-resistance-profile" },
    { city: "New York", country: "United States", lat: 40.71, lon: -74.0, pressure: 71, source: "CDC NARMS / BEAM outbreak-linked resistance context", url: "https://www.cdc.gov/narms/data/index.html" }
  ],
  fallbackResearch: [
    {
      title: "The WHO Bacterial Priority Pathogens List 2024: a prioritisation study to guide research, development, and public health strategies against antimicrobial resistance",
      source: "Lancet Infectious Diseases / PubMed",
      date: "2025-04-14",
      url: "https://pubmed.ncbi.nlm.nih.gov/40245910/"
    },
    {
      title: "Global burden of bacterial antimicrobial resistance 1990-2021: a systematic analysis with forecasts to 2050",
      source: "The Lancet / PubMed",
      date: "2024-09-16",
      url: "https://pubmed.ncbi.nlm.nih.gov/39299261/"
    },
    {
      title: "Burden of bacterial antimicrobial resistance in low-income and middle-income countries avertible by existing interventions",
      source: "The Lancet / PubMed",
      date: "2024-05-23",
      url: "https://pubmed.ncbi.nlm.nih.gov/38797180/"
    },
    {
      title: "The burden of bacterial antimicrobial resistance in the WHO African region in 2019: a cross-country systematic analysis",
      source: "Lancet Global Health / PubMed",
      date: "2023-12-19",
      url: "https://pubmed.ncbi.nlm.nih.gov/38134946/"
    }
  ]
};

function $(id) {
  return document.getElementById(id);
}

function getStoredCases() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
}

function setStoredCases(cases) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cases));
  } catch (e) {
    console.warn("localStorage is blocked, cases won't be saved locally.", e);
  }
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(loginKey) || "null");
  } catch {
    return null;
  }
}

function setSession(session) {
  try {
    localStorage.setItem(loginKey, JSON.stringify(session));
  } catch (e) {
    console.warn("localStorage is blocked, session won't be saved locally.", e);
  }
}

function initLogin() {
  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("loginName").value.trim();
    const email = $("loginEmail").value.trim();
    if (!name || !email.endsWith("@gmail.com")) {
      alert("Please enter your name and a Gmail address for the demo sign-in.");
      return;
    }
    const sessionData = { name, email };
    setSession(sessionData);
    $("sessionUser").textContent = `${name} (${email})`;
    $("loginOverlay").classList.add("hidden");
  });
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-button");
  const sections = document.querySelectorAll(".view-section");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => btn.classList.remove("active"));
      sections.forEach((section) => section.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.target).classList.add("active");
    });
  });
}

function renderMetrics() {
  const container = $("metricsGrid");
  container.innerHTML = "";
  appData.metrics.forEach((metric) => {
    const el = document.createElement("article");
    el.className = "metric-card";
    el.innerHTML = `<div class="metric-label">${metric.label}</div><div class="metric-value">${metric.value}</div>`;
    container.appendChild(el);
  });
}

function renderSources() {
  const container = $("sourceGrid");
  container.innerHTML = "";
  appData.sources.forEach((source) => {
    const card = document.createElement("article");
    card.className = "source-card";
    card.innerHTML = `
      <h4><strong>${source.title}</strong></h4>
      <p>${source.description}</p>
      <a href="${source.url}" target="_blank" rel="noreferrer">Open source</a>
    `;
    container.appendChild(card);
  });
}

function severityColor(percent) {
  if (percent >= 75) return { bg: "rgba(184,52,90,0.18)", color: "#b8345a" };
  if (percent >= 55) return { bg: "rgba(199,119,33,0.16)", color: "#a35b12" };
  return { bg: "rgba(31,143,95,0.16)", color: "#136f46" };
}

function populateFilters() {
  const countries = ["All countries", ...new Set(appData.surveillanceRows.map((r) => r.country))];
  const pathogens = ["All pathogens", ...new Set(appData.surveillanceRows.map((r) => r.pathogen))];
  $("countryFilter").innerHTML = countries.map((item) => `<option>${item}</option>`).join("");
  $("pathogenFilter").innerHTML = pathogens.map((item) => `<option>${item}</option>`).join("");
}

function renderSurveillanceTable() {
  const countryFilter = $("countryFilter").value || "All countries";
  const pathogenFilter = $("pathogenFilter").value || "All pathogens";
  const table = $("surveillanceTable");
  table.innerHTML = "";

  const rows = appData.surveillanceRows.filter((row) => {
    const matchCountry = countryFilter === "All countries" || row.country === countryFilter;
    const matchPathogen = pathogenFilter === "All pathogens" || row.pathogen === pathogenFilter;
    return matchCountry && matchPathogen;
  });

  rows.forEach((row) => {
    const colors = severityColor(row.resistancePercent);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.country}</td>
      <td>${row.region}</td>
      <td>${row.pathogen}</td>
      <td>${row.antibioticClass}</td>
      <td>${row.isolates}</td>
      <td><span class="resistance-pill" style="background:${colors.bg};color:${colors.color}">${row.resistancePercent}%</span></td>
      <td><a href="${row.sourceUrl}" target="_blank" rel="noreferrer">${row.sourceName}</a></td>
    `;
    table.appendChild(tr);
  });
}

function renderAtlas() {
  const container = $("atlasGrid");
  container.innerHTML = "";
  appData.pathogenAtlas.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "atlas-card";
    card.innerHTML = `
      <p class="eyebrow">${entry.priority}</p>
      <h4><strong>${entry.title}</strong></h4>
      <div class="atlas-list">${entry.items.map((item) => `<div>${item}</div>`).join("")}</div>
      <div class="source-links" style="margin-top:12px">${entry.links.map((link) => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a>`).join("")}</div>
    `;
    container.appendChild(card);
  });
}

function renderWorldMap() {
  const svg = $("worldMap");
  const width = 920;
  const height = 430;
  const projectX = (lon) => ((lon + 180) / 360) * width;
  const projectY = (lat) => ((90 - lat) / 180) * height;

  let markup = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="rgba(222,248,240,0.85)"></rect>
    <path d="M70 130 C130 90, 210 95, 255 145 C290 180, 285 230, 230 255 C180 278, 125 252, 90 225 C62 200, 50 162, 70 130 Z" fill="rgba(31,143,95,0.12)"></path>
    <path d="M290 105 C360 70, 510 68, 620 112 C698 144, 770 212, 736 260 C698 314, 610 305, 560 275 C520 252, 505 212, 458 205 C394 196, 330 214, 290 175 C265 150, 266 122, 290 105 Z" fill="rgba(14,116,144,0.12)"></path>
    <path d="M590 292 C626 276, 672 286, 703 317 C726 340, 722 376, 686 390 C642 407, 588 390, 567 352 C553 326, 561 304, 590 292 Z" fill="rgba(31,143,95,0.12)"></path>
    <line x1="0" y1="215" x2="${width}" y2="215" stroke="rgba(20,57,60,0.08)" />
  `;

  appData.hotspots.forEach((spot) => {
    const x = projectX(spot.lon);
    const y = projectY(spot.lat);
    const radius = 5 + (spot.pressure - 70) / 6;
    markup += `
      <circle cx="${x}" cy="${y}" r="${radius}" fill="rgba(184,52,90,0.72)"></circle>
      <circle cx="${x}" cy="${y}" r="${radius + 8}" fill="rgba(184,52,90,0.08)"></circle>
      <text x="${x + 10}" y="${y - 8}" font-size="12" fill="#14393c">${spot.city}</text>
    `;
  });
  svg.innerHTML = markup;

  const list = $("cityList");
  list.innerHTML = "";
  appData.hotspots
    .slice()
    .sort((a, b) => b.pressure - a.pressure)
    .forEach((spot) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${spot.city}, ${spot.country}</strong> — pressure score ${spot.pressure}. <a href="${spot.url}" target="_blank" rel="noreferrer">${spot.source}</a>`;
      list.appendChild(li);
    });
}

function riskBaseByPathogen(pathogen) {
  return {
    "Shigella": 74,
    "Salmonella": 64,
    "Campylobacter": 61,
    "Klebsiella pneumoniae": 78,
    "Escherichia coli": 67,
    "Staphylococcus aureus": 70,
    "Acinetobacter baumannii": 84,
    "Unknown": 50
  }[pathogen] || 50;
}

function classWeight(antibioticClass) {
  return {
    "Carbapenems": 18,
    "3rd-gen cephalosporins": 15,
    "Fluoroquinolones": 13,
    "Glycopeptides": 11,
    "Macrolides": 9,
    "Aminoglycosides": 8
  }[antibioticClass] || 8;
}

function classifyRisk(score) {
  if (score >= 78) return { label: "High AMR Watch", color: "#b8345a" };
  if (score >= 56) return { label: "Moderate AMR Watch", color: "#a35b12" };
  return { label: "Lower AMR Watch", color: "#136f46" };
}

function calculateRisk() {
  const pathogen = $("pathogen").value;
  const antibioticClass = $("antibioticClass").value;
  const sourceType = $("sourceType").value;
  const sampleSite = $("sampleSite").value;
  const age = Number($("age").value || 0);
  const antibioticDays = Number($("antibioticDays").value || 0);
  const hospitalDays = Number($("hospitalDays").value || 0);
  const outbreakIsolates = Number($("outbreakIsolates").value || 0);
  const narmsSequences = Number($("narmsSequences").value || 1);
  const serotype = $("serotype").value.toLowerCase();

  let score =
    riskBaseByPathogen(pathogen) +
    classWeight(antibioticClass) +
    (sourceType === "Human" ? 10 : sourceType === "Food" ? 8 : 6) +
    (sampleSite === "Blood" ? 14 : sampleSite === "Urine" ? 10 : sampleSite === "Respiratory" ? 12 : 8) +
    Math.min(antibioticDays * 1.2, 18) +
    Math.min(hospitalDays * 0.7, 14) +
    Math.min(outbreakIsolates * 2.0, 16) +
    Math.min(narmsSequences * 1.1, 12);

  if ($("deviceUse").checked) score += 8;
  if ($("travelHistory").checked) score += 6;
  if ($("foodExposure").checked) score += 5;
  if ($("immunocompromised").checked) score += 8;
  if (age >= 65) score += 4;
  if (serotype.includes("sonnei")) score += 7;
  if (serotype.includes("enteritidis")) score += 6;
  if (serotype.includes("newport")) score += 5;
  if (serotype.includes("baumannii")) score += 6;

  score = Math.max(20, Math.min(96, Math.round(score / 2)));
  const classification = classifyRisk(score);

  let pattern = "Mixed-source AMR pattern";
  if (pathogen === "Shigella") pattern = "Shigella-like high human-source AMR pattern";
  if (pathogen === "Salmonella") pattern = "Salmonella outbreak-associated AMR pattern";
  if (pathogen === "Klebsiella pneumoniae") pattern = "Hospital-linked high-priority Gram-negative pattern";
  if (pathogen === "Acinetobacter baumannii") pattern = "Critical carbapenem-resistance pressure pattern";

  let primaryAction = "Rapid diagnostics + stewardship review";
  let secondaryAction = "Outbreak tracing and hygiene reinforcement";
  if (pathogen === "Acinetobacter baumannii" || pathogen === "Klebsiella pneumoniae") {
    primaryAction = "Immediate susceptibility testing and infection control escalation";
    secondaryAction = "Screen contacts and review carbapenem use";
  }
  if (sourceType === "Food") secondaryAction = "Food-chain source tracing and contamination review";

  const summary =
    score >= 78
      ? "This case aligns with high surveillance-linked AMR concern and should be treated as a priority review case."
      : score >= 56
      ? "This case shows moderate AMR concern and deserves targeted stewardship plus close surveillance."
      : "This case has lower relative AMR concern, though continued monitoring is recommended.";

  const profile = [
    { label: "Pathogen pressure", value: Math.min(100, riskBaseByPathogen(pathogen) + 10) },
    { label: "Drug pressure", value: Math.min(100, classWeight(antibioticClass) * 4 + antibioticDays * 2) },
    { label: "Outbreak linkage", value: Math.min(100, outbreakIsolates * 10 + narmsSequences * 7) },
    { label: "Transmission concern", value: Math.min(100, hospitalDays * 4 + (sourceType === "Human" ? 28 : 20)) }
  ];

  return { score, classification, pattern, primaryAction, secondaryAction, summary, profile };
}

function renderRisk(result) {
  $("riskScore").textContent = result.score;
  $("riskChip").textContent = result.classification.label;
  $("riskChip").style.background = `${result.classification.color}22`;
  $("riskChip").style.color = result.classification.color;
  $("riskTitle").textContent =
    result.score >= 78 ? "High surveillance-linked AMR risk" :
    result.score >= 56 ? "Moderate surveillance-linked AMR risk" :
    "Lower surveillance-linked AMR risk";
  $("riskSummary").textContent = result.summary;
  $("patternLabel").textContent = result.pattern;
  $("primaryAction").textContent = result.primaryAction;
  $("secondaryAction").textContent = result.secondaryAction;

  const degrees = Math.round((result.score / 100) * 360);
  $("riskRing").style.background =
    `radial-gradient(circle at center, white 58%, transparent 59%), conic-gradient(${result.classification.color} 0deg, ${result.classification.color} ${degrees}deg, rgba(20,57,60,0.08) ${degrees}deg 360deg)`;

  const bars = $("profileBars");
  bars.innerHTML = "";
  result.profile.forEach((item) => {
    const el = document.createElement("div");
    el.className = "mini-bar-row";
    el.innerHTML = `
      <div class="mini-bar-label"><span>${item.label}</span><strong>${item.value}</strong></div>
      <div class="mini-track"><div class="mini-fill" style="width:${item.value}%"></div></div>
    `;
    bars.appendChild(el);
  });
}

function collectCaseEntry() {
  const prediction = calculateRisk();
  return {
    patientId: $("patientId").value || `P-${Date.now().toString().slice(-4)}`,
    country: $("country").value || "Unknown",
    pathogen: $("pathogen").value,
    antibioticClass: $("antibioticClass").value,
    riskScore: prediction.score,
    riskLevel: prediction.classification.label,
    primaryAction: prediction.primaryAction
  };
}

function renderCaseTable() {
  const tbody = $("caseTable");
  const cases = getStoredCases();
  tbody.innerHTML = "";
  if (!cases.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="7">No saved cases yet. Use the prediction form and click <strong>Save Case</strong>.</td>`;
    tbody.appendChild(row);
    return;
  }

  cases.slice().reverse().forEach((entry) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.patientId}</td>
      <td>${entry.country}</td>
      <td>${entry.pathogen}</td>
      <td>${entry.antibioticClass}</td>
      <td>${entry.riskScore}</td>
      <td>${entry.riskLevel}</td>
      <td>${entry.primaryAction}</td>
    `;
    tbody.appendChild(row);
  });
}

function saveCase() {
  const cases = getStoredCases();
  cases.push(collectCaseEntry());
  setStoredCases(cases);
  renderCaseTable();
}

function exportCases() {
  const cases = getStoredCases();
  if (!cases.length) {
    alert("No cases saved yet.");
    return;
  }
  const headers = ["patientId", "country", "pathogen", "antibioticClass", "riskScore", "riskLevel", "primaryAction"];
  const rows = [
    headers.join(","),
    ...cases.map((entry) => headers.map((key) => `"${String(entry[key] ?? "").replaceAll('"', '""')}"`).join(","))
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "resistx_collected_cases.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function buildProjectionSeries() {
  const stewardship = Number($("stewardship").value);
  const diagnostics = Number($("diagnostics").value);
  const hygiene = Number($("hygiene").value);
  const foodControl = Number($("foodControl").value);
  const oneHealth = Number($("oneHealth").value);
  const strength = (stewardship + diagnostics + hygiene + foodControl + oneHealth) / 5;
  const finalValue = Math.max(0.31, Number((0.96 - strength * 0.0042).toFixed(3)));
  const series = [];
  for (let month = 0; month < 12; month += 1) {
    const progress = month / 11;
    series.push(Number((0.92 - (0.92 - finalValue) * progress).toFixed(3)));
  }
  return { finalValue, series };
}

function renderSimulator() {
  const { finalValue, series } = buildProjectionSeries();
  $("projectionScore").textContent = finalValue.toFixed(2);
  $("projectionLabel").textContent =
    finalValue <= 0.55 ? "Very strong improvement" :
    finalValue <= 0.7 ? "Strong improvement" :
    finalValue <= 0.82 ? "Moderate improvement" :
    "Limited improvement";

  const svg = $("simChart");
  const width = 820;
  const height = 300;
  const padding = { top: 24, right: 24, bottom: 34, left: 44 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const minY = 0.3;
  const maxY = 1.0;

  const xScale = (i) => padding.left + (i / 11) * chartWidth;
  const yScale = (v) => padding.top + ((maxY - v) / (maxY - minY)) * chartHeight;

  let markup = "";
  [0.4, 0.6, 0.8, 1.0].forEach((tick) => {
    const y = yScale(tick);
    markup += `<line x1="${padding.left}" y1="${y}" x2="${padding.left + chartWidth}" y2="${y}" stroke="rgba(20,57,60,0.08)" />`;
    markup += `<text x="${padding.left - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="#56757a">${tick.toFixed(1)}</text>`;
  });
  const baselinePath = Array.from({ length: 12 }, (_, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(0.92 + (0.07 * Math.min(i / 3, 1)))}`).join(" ");
  const strategyPath = series.map((point, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(point)}`).join(" ");
  markup += `<path d="${baselinePath}" fill="none" stroke="#b8345a" stroke-width="3" stroke-dasharray="6 6"></path>`;
  markup += `<path d="${strategyPath}" fill="none" stroke="#0e7490" stroke-width="4" stroke-linecap="round"></path>`;
  series.forEach((point, i) => {
    markup += `<circle cx="${xScale(i)}" cy="${yScale(point)}" r="4" fill="#0e7490"></circle>`;
    markup += `<text x="${xScale(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#56757a">M${i + 1}</text>`;
  });
  markup += `<text x="${padding.left + 8}" y="${padding.top + 12}" fill="#b8345a" font-size="12">Baseline</text>`;
  markup += `<text x="${padding.left + 84}" y="${padding.top + 12}" fill="#0e7490" font-size="12">Adjusted strategy</text>`;
  svg.innerHTML = markup;
}

async function loadPubMedFeed() {
  const status = $("researchStatus");
  const grid = $("researchGrid");
  grid.innerHTML = "";

  try {
    const searchUrl = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=antimicrobial%20resistance%5BMeSH%20Terms%5D&retmax=8&sort=pub+date&retmode=json";
    const searchResp = await fetch(searchUrl);
    const searchJson = await searchResp.json();
    const ids = searchJson.esearchresult?.idlist || [];
    if (!ids.length) throw new Error("No PubMed IDs returned");

    const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(",")}&retmode=json`;
    const summaryResp = await fetch(summaryUrl);
    const summaryJson = await summaryResp.json();
    const papers = ids.map((id) => summaryJson.result[id]).filter(Boolean);

    papers.forEach((paper) => {
      const card = document.createElement("article");
      card.className = "research-card";
      card.innerHTML = `
        <h4><strong>${paper.title}</strong></h4>
        <p>${paper.fulljournalname || paper.source || "PubMed"} | ${paper.pubdate || "Recent"}</p>
        <a href="https://pubmed.ncbi.nlm.nih.gov/${paper.uid}/" target="_blank" rel="noreferrer">Open PubMed record</a>
      `;
      grid.appendChild(card);
    });
    status.textContent = "Live PubMed feed loaded via NCBI E-utilities.";
  } catch (error) {
    status.textContent = "Live PubMed feed could not be loaded right now. Showing recent fallback papers.";
    appData.fallbackResearch.forEach((paper) => {
      const card = document.createElement("article");
      card.className = "research-card";
      card.innerHTML = `
        <h4><strong>${paper.title}</strong></h4>
        <p>${paper.source} | ${paper.date}</p>
        <a href="${paper.url}" target="_blank" rel="noreferrer">Open source</a>
      `;
      grid.appendChild(card);
    });
  }
}

function wireEvents() {
  $("countryFilter").addEventListener("change", renderSurveillanceTable);
  $("pathogenFilter").addEventListener("change", renderSurveillanceTable);
  $("analyzeBtn").addEventListener("click", () => renderRisk(calculateRisk()));
  $("saveCaseBtn").addEventListener("click", () => {
    renderRisk(calculateRisk());
    saveCase();
  });
  $("exportBtn").addEventListener("click", exportCases);
  ["stewardship", "diagnostics", "hygiene", "foodControl", "oneHealth"].forEach((id) => {
    $(id).addEventListener("input", renderSimulator);
  });
}

function initialize() {
  initLogin();
  initTabs();
  renderMetrics();
  renderSources();
  populateFilters();
  renderSurveillanceTable();
  renderAtlas();
  renderWorldMap();
  renderRisk(calculateRisk());
  renderCaseTable();
  renderSimulator();
  wireEvents();
  loadPubMedFeed();
}

initialize();
