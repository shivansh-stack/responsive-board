const INTERNSHIPS = [
  {
    id: "int-101",
    role: "Full Stack Web Intern",
    company: "CloudScale Labs",
    domain: "Full Stack",
    location: "Remote",
    stipend: "₹20,000 / mo",
    duration: "3 Months",
    summary: "Build accessible web interfaces and REST APIs using modern JavaScript and SQL.",
    skills: ["HTML/CSS", "JavaScript", "REST APIs", "SQL"]
  },
  {
    id: "int-102",
    role: "Backend & Systems Intern",
    company: "Northstar Infra",
    domain: "Backend & Cloud",
    location: "Bengaluru",
    stipend: "₹25,000 / mo",
    duration: "6 Months",
    summary: "Work on service reliability, container deployments, and database query optimization.",
    skills: ["Java", "Linux", "Docker", "PostgreSQL"]
  },
  {
    id: "int-103",
    role: "Applied AI & Data Intern",
    company: "VectorPulse AI",
    domain: "AI & Data",
    location: "Remote",
    stipend: "₹22,000 / mo",
    duration: "3 Months",
    summary: "Evaluate retrieval pipelines, clean structured datasets, and build evaluation scripts.",
    skills: ["Python", "Embeddings", "RAG", "Evaluation"]
  },
  {
    id: "int-104",
    role: "Product Design & Frontend Intern",
    company: "CraftGrid Studio",
    domain: "UI/UX & Product",
    location: "Pune",
    stipend: "₹15,000 / mo",
    duration: "2 Months",
    summary: "Translate wireframes into responsive, accessible components with WCAG contrast compliance.",
    skills: ["Figma", "Accessibility", "CSS Grid", "Design Systems"]
  },
  {
    id: "int-105",
    role: "Java Spring Boot Intern",
    company: "FinLedger Systems",
    domain: "Full Stack",
    location: "Hyderabad",
    stipend: "₹24,000 / mo",
    duration: "6 Months",
    summary: "Develop server-rendered views and JSON endpoints with validation and unit tests.",
    skills: ["Java", "Spring Boot", "HTML/CSS", "Git"]
  },
  {
    id: "int-106",
    role: "Cloud DevOps Intern",
    company: "ShipFast Cloud",
    domain: "Backend & Cloud",
    location: "Remote",
    stipend: "₹28,000 / mo",
    duration: "3 Months",
    summary: "Automate CI pipelines, monitor build logs, and document deployment runbooks.",
    skills: ["CI/CD", "Bash", "Containers", "Monitoring"]
  }
];

const listEl = document.getElementById("internship-list");
const searchInput = document.getElementById("search-input");
const domainSelect = document.getElementById("domain-select");
const resetBtn = document.getElementById("reset-btn");
const resultsCountEl = document.getElementById("results-count");
const statusBannerEl = document.getElementById("status-banner");

const state = {
  search: "",
  domain: "all",
  savedIds: new Set()
};

function showError(message) {
  statusBannerEl.hidden = false;
  statusBannerEl.textContent = message;
}

function clearError() {
  statusBannerEl.hidden = true;
  statusBannerEl.textContent = "";
}

function validateRecords(records) {
  if (!Array.isArray(records)) {
    throw new Error("Internship dataset is malformed.");
  }
  return records.filter(
    (item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.role === "string" &&
      typeof item.company === "string" &&
      typeof item.domain === "string"
  );
}

function getFilteredInternships(records) {
  const query = state.search.trim().toLowerCase();

  return records.filter((item) => {
    const matchesDomain = state.domain === "all" || item.domain === state.domain;
    if (!matchesDomain) return false;

    if (!query) return true;
    const haystack = [
      item.role,
      item.company,
      item.domain,
      item.location,
      ...(item.skills || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

function createCardElement(item) {
  const li = document.createElement("li");
  li.className = "card";

  const isSaved = state.savedIds.has(item.id);

  const top = document.createElement("div");
  top.className = "card-top";

  const titleWrap = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.className = "card-title";
  h2.textContent = item.role;

  const meta = document.createElement("p");
  meta.className = "company-meta";
  meta.textContent = `${item.company} • ${item.location} • ${item.duration}`;

  titleWrap.append(h2, meta);

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = item.domain;

  top.append(titleWrap, badge);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = item.summary;

  const tagsUl = document.createElement("ul");
  tagsUl.className = "tags";
  tagsUl.setAttribute("aria-label", "Required skills");
  (item.skills || []).forEach((skill) => {
    const tagLi = document.createElement("li");
    tagLi.className = "tag";
    tagLi.textContent = skill;
    tagsUl.appendChild(tagLi);
  });

  const bodyWrap = document.createElement("div");
  bodyWrap.append(top, desc, tagsUl);

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const stipend = document.createElement("span");
  stipend.className = "stipend";
  stipend.textContent = item.stipend;

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = isSaved ? "btn-primary" : "btn-secondary";
  saveBtn.setAttribute("aria-pressed", String(isSaved));
  saveBtn.setAttribute("aria-label", `${isSaved ? "Remove bookmark for" : "Bookmark"} ${item.role} at ${item.company}`);
  saveBtn.textContent = isSaved ? "Saved" : "Save Role";

  saveBtn.addEventListener("click", () => {
    if (state.savedIds.has(item.id)) {
      state.savedIds.delete(item.id);
    } else {
      state.savedIds.add(item.id);
    }
    render();
  });

  footer.append(stipend, saveBtn);
  li.append(bodyWrap, footer);
  return li;
}

function renderEmptyState() {
  const wrapper = document.createElement("div");
  wrapper.className = "empty-state";

  const heading = document.createElement("h2");
  heading.textContent = "No matching internships found";

  const text = document.createElement("p");
  text.textContent = "Try clearing your search term or switching to a broader domain.";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "btn-primary";
  clearBtn.textContent = "Clear All Filters";
  clearBtn.addEventListener("click", resetFilters);

  wrapper.append(heading, text, clearBtn);
  listEl.appendChild(wrapper);
}

function resetFilters() {
  state.search = "";
  state.domain = "all";
  searchInput.value = "";
  domainSelect.value = "all";
  clearError();
  render();
  searchInput.focus();
}

function render() {
  clearError();
  listEl.innerHTML = "";

  let validRecords;
  try {
    validRecords = validateRecords(INTERNSHIPS);
  } catch (err) {
    resultsCountEl.textContent = "0 listings";
    showError(err.message || "Unable to load internship listings.");
    return;
  }

  const matches = getFilteredInternships(validRecords);
  resultsCountEl.textContent = `${matches.length} ${matches.length === 1 ? "role" : "roles"} shown`;

  if (matches.length === 0) {
    renderEmptyState();
    return;
  }

  const fragment = document.createDocumentFragment();
  matches.forEach((item) => fragment.appendChild(createCardElement(item)));
  listEl.appendChild(fragment);
}

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});

domainSelect.addEventListener("change", (e) => {
  state.domain = e.target.value;
  render();
});

resetBtn.addEventListener("click", resetFilters);

render();