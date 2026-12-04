// Gera public/curriculo-{pt,en,es}.pdf (site) a partir de cv/content.mjs e,
// em cv/pdfs/ (local, fora do git), cópias gerais + versões Backend/Front-end/Full Stack.
// Uso: node cv/build.mjs   (requer Google Chrome ou Microsoft Edge instalado)
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { curriculos } from "./content.mjs";
import { variantes } from "./variantes.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public");
const localDir = join(root, "cv", "pdfs");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const list = (items) => `<ul>${items.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;

function render(cv) {
  const c = cv.contact;
  const l = cv.labels;
  const shortUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  const experience = cv.experience
    .map(
      (e) => `
    <div class="job">
      <div class="row"><h3>${esc(e.title)}</h3><span class="period">${esc(e.period)}</span></div>
      <div class="company">${esc(e.company)} · ${esc(e.location)}</div>
      ${list(e.bullets)}
      ${(e.projects ?? [])
        .map(
          (p) => `
        <div class="project">
          <h4>${esc(p.name)}${p.role ? ` <span class="role">— ${esc(p.role)}</span>` : ""}</h4>
          ${list(p.bullets)}
        </div>`,
        )
        .join("")}
      <p class="tech"><strong>${esc(l.tech)}:</strong> ${esc(e.tech)}</p>
    </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${cv.lang}">
<head>
<meta charset="utf-8">
<title>${esc(cv.name)} – CV</title>
<style>
  @page { size: A4; margin: 13mm 15mm; }
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 9.6pt; line-height: 1.38; color: #1a1a1a; margin: 0; }
  h1 { font-size: 21pt; margin: 0; letter-spacing: 0.2px; }
  .headline { font-size: 10.2pt; font-weight: bold; color: #1f3a5f; margin: 3px 0 6px; }
  .contact { font-size: 9pt; color: #333; }
  .contact a { color: #1f3a5f; text-decoration: none; }
  h2 { font-size: 10.6pt; text-transform: uppercase; letter-spacing: 0.8px; color: #1f3a5f;
       border-bottom: 1.2px solid #1f3a5f; padding-bottom: 2px; margin: 13px 0 6px; }
  h3 { font-size: 10pt; margin: 0; }
  h4 { font-size: 9.6pt; margin: 7px 0 2px; color: #1f3a5f; }
  .role { font-weight: normal; color: #333; }
  p { margin: 0 0 5px; }
  ul { margin: 2px 0 4px; padding-left: 15px; }
  li { margin: 0 0 2px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .period { white-space: nowrap; font-size: 9pt; color: #333; }
  .company { font-style: italic; color: #333; margin-bottom: 2px; }
  .job { margin-bottom: 9px; }
  li, .skills div { break-inside: avoid; }
  h2, h3, h4 { break-after: avoid; }
  .tech { font-size: 9pt; margin-top: 3px; }
  .skills div { margin-bottom: 2px; }
</style>
</head>
<body>
  <header>
    <h1>${esc(cv.name)}</h1>
    <div class="headline">${esc(cv.headline)}</div>
    <div class="contact">
      ${esc(c.location[cv.lang.slice(0, 2)])} | ${esc(c.phone)} |
      <a href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>
      LinkedIn: <a href="${esc(c.linkedin)}">${esc(shortUrl(c.linkedin))}</a> |
      Portfolio: <a href="${esc(c.portfolio)}">${esc(shortUrl(c.portfolio))}</a>
    </div>
  </header>

  <h2>${esc(l.summary)}</h2>
  ${cv.summary.map((p) => `<p>${esc(p)}</p>`).join("")}

  <h2>${esc(l.skills)}</h2>
  <div class="skills">
    ${cv.skills.map(([g, items]) => `<div><strong>${esc(g)}:</strong> ${esc(items)}</div>`).join("")}
  </div>

  <h2>${esc(l.experience)}</h2>
  ${experience}

  <h2>${esc(l.education)}</h2>
  ${cv.education
    .map(
      (e) => `<div class="row"><h3>${esc(e.title)}</h3><span class="period">${esc(e.period)}</span></div>
      <div class="company">${esc(e.place)}</div>${e.note ? `<ul><li>${esc(e.note)}</li></ul>` : ""}`,
    )
    .join("")}

  <h2>${esc(l.courses)}</h2>
  ${cv.courses
    .map((e) => `<div class="row"><span><strong>${esc(e.title)}</strong> · ${esc(e.place)}</span><span class="period">${esc(e.period)}</span></div>`)
    .join("")}

  <h2>${esc(l.languages)}</h2>
  <p>${cv.languages.map(esc).join(" | ")}</p>
</body>
</html>`;
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("Chrome/Edge não encontrado. Defina CHROME_PATH.");
  return found;
}

const browser = findBrowser();
const work = mkdtempSync(join(tmpdir(), "cv-build-"));
mkdirSync(outDir, { recursive: true });

function printPdf(cv, pdfPath) {
  const htmlPath = join(work, basename(pdfPath).replace(/\.pdf$/, ".html"));
  writeFileSync(htmlPath, render(cv), "utf8");
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--user-data-dir=${join(work, "profile")}`,
    `--print-to-pdf=${pdfPath}`,
    pathToFileURL(htmlPath).href,
  ], { stdio: "ignore" });
  console.log(`ok  ${pdfPath}`);
}

// Aplica uma variante (backend/frontend/fullstack) sobre o currículo base de um idioma.
function aplicarVariante(base, v, langKey) {
  const t = v[langKey] ?? {};
  const cv = structuredClone(base);
  if (t.headline) cv.headline = t.headline;
  if (t.summary) cv.summary = t.summary;
  cv.skills = v.ordemSkills.map((i) => base.skills[i]);
  for (const exp of cv.experience) {
    if (t.titulos?.[exp.company]) exp.title = t.titulos[exp.company];
    for (const p of exp.projects ?? []) {
      const key = Object.keys(v.promover).find((k) => p.name.startsWith(k));
      if (!key) continue;
      const idx = v.promover[key];
      const promoted = idx.map((i) => p.bullets[i]);
      const rest = p.bullets.filter((_, i) => !idx.includes(i));
      p.bullets = [rest[0], ...promoted, ...rest.slice(1)];
    }
  }
  return cv;
}

const langKeyOf = (cv) => cv.lang.slice(0, 2);
const LANG_SUFFIX = { pt: "PT", en: "EN", es: "ES" };

try {
  // 1) Versões gerais: site (public/) + cópia local.
  mkdirSync(localDir, { recursive: true });
  for (const cv of curriculos) {
    const pdfPath = join(outDir, cv.file);
    printPdf(cv, pdfPath);
    copyFileSync(pdfPath, join(localDir, `Joao-Taveira-CV-${LANG_SUFFIX[langKeyOf(cv)]}.pdf`));
  }

  // 2) Versões por vaga: somente locais (cv/pdfs/, fora do git e do site).
  for (const [nome, v] of Object.entries(variantes)) {
    const dir = join(localDir, nome);
    mkdirSync(dir, { recursive: true });
    for (const base of curriculos) {
      const lk = langKeyOf(base);
      printPdf(aplicarVariante(base, v, lk), join(dir, `Joao-Taveira-${v.arquivo}-${LANG_SUFFIX[lk]}.pdf`));
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
