/* ═══════════════════════════════════════════════════════════════════════
   Site académique — moteur d'affichage bilingue
   Ce fichier n'a normalement pas besoin d'être modifié : tout le contenu
   se trouve dans data/contenu.js.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
"use strict";

/* ───────────── Libellés de l'interface (hors contenu) ───────────── */
var UI = {
  skip:            { fr: "Aller au contenu principal", en: "Skip to main content" },
  navSous:         { fr: "Revenue management · Données · IA", en: "Revenue Management · Data · AI" },
  navApropos:      { fr: "À propos", en: "About" },
  navRecherche:    { fr: "Recherche", en: "Research" },
  navEnseignements:{ fr: "Enseignements", en: "Teaching" },
  navRessources:   { fr: "Ressources", en: "Resources" },
  navPublications: { fr: "Publications", en: "Publications" },
  navContact:      { fr: "Contact", en: "Contact" },
  heroSur:         { fr: "Enseignant-chercheur", en: "Faculty Researcher" },
  heroBtn1:        { fr: "Ressources pédagogiques", en: "Teaching resources" },
  heroBtn2:        { fr: "Axes de recherche", en: "Research areas" },
  heroBtn3:        { fr: "Me contacter", en: "Get in touch" },
  kickApropos:     { fr: "Présentation", en: "Profile" },
  titreApropos:    { fr: "À propos", en: "About" },
  kickRecherche:   { fr: "Travaux", en: "Work" },
  titreRecherche:  { fr: "Axes de recherche", en: "Research areas" },
  sousRecherche:   { fr: "Quatre thématiques articulées autour d'une même question : comment les données et les modèles transforment-ils la décision économique dans les services ?",
                     en: "Four strands built around a single question: how do data and models reshape economic decision-making in services?" },
  kickEns:         { fr: "Pédagogie", en: "Teaching" },
  titreEns:        { fr: "Enseignements", en: "Teaching" },
  sousEns:         { fr: "Les supports associés à chaque cours sont accessibles depuis la section Ressources.",
                     en: "Materials for each course are available from the Resources section." },
  kickRes:         { fr: "Accès libre", en: "Open access" },
  titreRes:        { fr: "Ressources pédagogiques", en: "Teaching resources" },
  sousRes:         { fr: "Simulateurs, classeurs de calcul et supports de cours, librement téléchargeables pour un usage pédagogique.",
                     en: "Simulators, spreadsheet models and course materials, freely downloadable for educational use." },
  phRech:          { fr: "Rechercher une ressource…", en: "Search resources…" },
  resVide:         { fr: "Aucune ressource ne correspond à cette recherche.", en: "No resource matches this search." },
  filtreTous:      { fr: "Toutes", en: "All" },
  kickPub:         { fr: "Travaux publiés", en: "Published work" },
  titrePub:        { fr: "Publications", en: "Publications" },
  sousPub:         { fr: "Ouvrages, articles et communications.", en: "Books, articles and conference papers." },
  kickContact:     { fr: "Échanger", en: "Get in touch" },
  titreContact:    { fr: "Contact", en: "Contact" },
  contactTexte:    { fr: "Je suis ouvert aux collaborations de recherche, aux interventions en formation initiale ou continue, et aux échanges avec les professionnels du secteur sur les usages concrets de la tarification algorithmique. Les enseignants qui souhaitent réutiliser les outils de ce site peuvent me contacter pour obtenir les corrigés et les jeux de données d'évaluation.",
                     en: "I welcome research collaborations, teaching engagements in degree or executive programmes, and exchanges with industry practitioners on the practical uses of algorithmic pricing. Instructors wishing to reuse the tools on this site are welcome to contact me for answer keys and assessment datasets." },
  footTitre1:      { fr: "Réutilisation", en: "Reuse" },
  footTitre2:      { fr: "Navigation", en: "Navigation" },
  footHaut:        { fr: '<a href="#accueil">Haut de page ↑</a>', en: '<a href="#accueil">Back to top ↑</a>' },
  telecharger:     { fr: "Télécharger", en: "Download" },
  ouvrir:          { fr: "Ouvrir", en: "Open" },
  consulter:       { fr: "Consulter", en: "View" },
  phare:           { fr: "À la une", en: "Featured" },
  surDemande:      { fr: "Sur demande", en: "On request" },
  voirRes:         { fr: "Supports du cours", en: "Course materials" },
  aucunePub:       { fr: "Références à compléter.", en: "References to be added." },
  labEmail:        { fr: "Courriel", en: "Email" },
  labLinkedin:     { fr: "LinkedIn", en: "LinkedIn" },
  labOrcid:        { fr: "ORCID", en: "ORCID" },
  labScholar:      { fr: "Google Scholar", en: "Google Scholar" },
  labRg:           { fr: "ResearchGate", en: "ResearchGate" },
  labHal:          { fr: "HAL", en: "HAL" },
  labCv:           { fr: "Curriculum vitæ", en: "Curriculum vitae" },
  typeOuvrage:     { fr: "Ouvrage", en: "Book" },
  typeArticle:     { fr: "Article", en: "Article" },
  typeChapitre:    { fr: "Chapitre", en: "Chapter" },
  typeCommunication:{fr: "Communication", en: "Conference" },
  typeRapport:     { fr: "Rapport", en: "Report" },
  sansDate:        { fr: "à paraître", en: "forthcoming" }
};

var LANG = "fr";
var S = window.SITE || {};

/* ───────────── Utilitaires ───────────── */
function t(cle) { var o = UI[cle]; return o ? (o[LANG] || o.fr) : ""; }
function tr(v)  { if (v === undefined || v === null) return ""; return typeof v === "string" ? v : (v[LANG] || v.fr || ""); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) {
  return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function el(id) { return document.getElementById(id); }
function vide(x) { return !x || String(x).trim() === ""; }

/* ───────────── Rendu ───────────── */
function rendreTextesUI() {
  document.querySelectorAll("[data-t]").forEach(function (n) {
    var v = t(n.getAttribute("data-t"));
    if (v.indexOf("<") === 0) n.innerHTML = v; else n.textContent = v;
  });
  document.querySelectorAll("[data-tp]").forEach(function (n) {
    n.setAttribute("placeholder", t(n.getAttribute("data-tp")));
  });
  document.documentElement.lang = LANG;
}

function rendreProfil() {
  var p = S.profil || {};
  if (p.nom) { el("navNom").textContent = p.nom; el("heroNom").textContent = p.nom; }
  if (p.initiales) el("monoLogo").textContent = p.initiales;
  el("heroRole").textContent = tr(p.titre);
  el("heroAccroche").textContent = tr(p.accroche);

  var por = el("portrait");
  if (!vide(p.photo)) {
    por.innerHTML = '<img class="portrait" src="' + esc(p.photo) + '" alt="' + esc(p.nom || "") + '">';
  } else {
    por.innerHTML = '<div class="portrait-vide" aria-hidden="true">' + esc(p.initiales || "") + "</div>";
  }

  var bio = tr(p.bio);
  var paras = Array.isArray(bio) ? bio : (Array.isArray(p.bio && p.bio[LANG]) ? p.bio[LANG] : [bio]);
  el("bio").innerHTML = paras.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("");

  document.title = (p.nom || "") + " — " + tr(p.titre);
}

function rendreAxes() {
  var a = S.axes || [];
  el("axes").innerHTML = a.map(function (x) {
    var mots = (x.mots || []).map(function (m) { return '<span class="puce">' + esc(m) + "</span>"; }).join("");
    return '<article class="carte carte-axe"><h3>' + esc(tr(x.titre)) + "</h3><p>" +
      esc(tr(x.texte)) + '</p><div class="puces">' + mots + "</div></article>";
  }).join("");
}

function rendreCours() {
  var c = S.enseignements || [];
  el("cours").innerHTML = c.map(function (x) {
    var meta = "";
    if (!vide(tr(x.niveau)))        meta += '<span class="etiq">' + esc(tr(x.niveau)) + "</span>";
    if (!vide(tr(x.etablissement))) meta += '<span class="etiq douce">' + esc(tr(x.etablissement)) + "</span>";
    if (!vide(tr(x.volume)))        meta += '<span class="etiq douce">' + esc(tr(x.volume)) + "</span>";
    var liens = (x.ressources || []).map(function (id) {
      var r = (S.ressources || []).filter(function (y) { return y.id === id; })[0];
      if (!r) return "";
      return '<a class="btn btn-ligne btn-sm" href="#res-' + esc(id) + '">' + esc(tr(r.titre)) + "</a>";
    }).join("");
    return '<article class="cours"><div class="meta">' + meta + "</div><h3>" +
      esc(tr(x.intitule)) + "</h3><p>" + esc(tr(x.resume)) + "</p>" +
      (liens ? '<div class="cours-liens">' + liens + "</div>" : "") + "</article>";
  }).join("");
}

/* ── Ressources ── */
var filtreActif = "*", requete = "";

function typesPresents() {
  var vus = {}, out = [];
  (S.ressources || []).forEach(function (r) {
    var k = tr(r.cours) || "—";
    if (!vus[k]) { vus[k] = 1; out.push(k); }
  });
  return out;
}

function rendreFiltres() {
  var groupes = typesPresents();
  var h = '<button class="filtre' + (filtreActif === "*" ? " on" : "") + '" data-f="*">' + t("filtreTous") + "</button>";
  groupes.forEach(function (g) {
    h += '<button class="filtre' + (filtreActif === g ? " on" : "") + '" data-f="' + esc(g) + '">' + esc(g) + "</button>";
  });
  el("filtres").innerHTML = h;
  el("filtres").querySelectorAll(".filtre").forEach(function (b) {
    b.addEventListener("click", function () { filtreActif = b.getAttribute("data-f"); rendreFiltres(); rendreRessources(); });
  });
}

function rendreRessources() {
  var liste = (S.ressources || []).slice();
  liste.sort(function (a, b) { return (b.mis_en_avant ? 1 : 0) - (a.mis_en_avant ? 1 : 0); });

  var q = requete.trim().toLowerCase();
  var vis = liste.filter(function (r) {
    if (filtreActif !== "*" && (tr(r.cours) || "—") !== filtreActif) return false;
    if (!q) return true;
    var champ = [tr(r.titre), tr(r.description), tr(r.cours), (r.mots || []).join(" "), r.type].join(" ").toLowerCase();
    return champ.indexOf(q) >= 0;
  });

  el("resVide").style.display = vis.length ? "none" : "block";
  el("listeRes").innerHTML = vis.map(function (r) {
    var type = (r.type || "pdf").toLowerCase();
    var mots = (r.mots || []).map(function (m) { return '<span class="puce">' + esc(m) + "</span>"; }).join("");
    var lien = esc(r.fichier || "#");
    var prive = r.acces === "prive";
    var actions = "";
    if (prive) {
      actions = '<a class="btn btn-ligne btn-sm" href="#contact">' + t("surDemande") + "</a>";
    } else if (type === "lien") {
      actions = '<a class="btn btn-plein btn-sm" href="' + lien + '" target="_blank" rel="noopener">' + t("consulter") + " ↗</a>";
    } else {
      if (r.ouvrir) actions += '<a class="btn btn-plein btn-sm" href="' + lien + '" target="_blank" rel="noopener">' + t("ouvrir") + " ↗</a>";
      actions += '<a class="btn ' + (r.ouvrir ? "btn-ligne" : "btn-plein") + ' btn-sm" href="' + lien + '" download>' + t("telecharger") + " ↓</a>";
    }
    var sous = [];
    if (!vide(tr(r.cours))) sous.push(esc(tr(r.cours)));
    if (!vide(r.taille) && !prive) sous.push(esc(r.taille));
    if (!vide(r.date)) sous.push(esc(r.date));

    return '<article class="res' + (r.mis_en_avant ? " phare" : "") + '" id="res-' + esc(r.id || "") + '">' +
      (r.mis_en_avant ? '<div class="ruban">★ ' + t("phare") + "</div>" : "") +
      '<div class="res-haut"><div class="icone i-' + esc(type) + '">' + esc(type.toUpperCase()) + "</div>" +
      '<div><h3>' + esc(tr(r.titre)) + '</h3><div class="sous">' + sous.join(" · ") + "</div></div></div>" +
      "<p>" + esc(tr(r.description)) + "</p>" +
      (mots ? '<div class="puces" style="margin-bottom:14px">' + mots + "</div>" : "") +
      '<div class="res-bas">' + actions + "</div></article>";
  }).join("");
}

/* ── Publications ── */
function rendrePublications() {
  var p = (S.publications || []).slice();
  if (!p.length) { el("listePub").innerHTML = '<div class="vide">' + t("aucunePub") + "</div>"; return; }
  p.sort(function (a, b) { return String(b.annee || "").localeCompare(String(a.annee || "")); });
  el("listePub").innerHTML = p.map(function (x) {
    var cle = "type" + (x.type || "article").charAt(0).toUpperCase() + (x.type || "article").slice(1);
    var liens = [];
    if (!vide(x.doi))  liens.push('<a href="https://doi.org/' + esc(x.doi) + '" target="_blank" rel="noopener">DOI</a>');
    if (!vide(x.lien)) liens.push('<a href="' + esc(x.lien) + '" target="_blank" rel="noopener">' + t("consulter") + " ↗</a>");
    return '<article class="pub"><div class="an">' + esc(x.annee || t("sansDate")) +
      "<small>" + (UI[cle] ? t(cle) : "") + "</small></div><div><h3>" + esc(tr(x.titre)) + "</h3>" +
      '<div class="aut">' + esc(x.auteurs || "") + '</div><div class="sup">' + esc(tr(x.support)) + "</div>" +
      (liens.length ? '<div class="liens">' + liens.join(" · ") + "</div>" : "") + "</div></article>";
  }).join("");
}

/* ── Contact & pied ── */
function rendreContact() {
  var l = (S.profil && S.profil.liens) || {};
  var lignes = [
    ["labEmail",    l.email,        l.email ? "mailto:" + l.email : ""],
    ["labLinkedin", l.linkedin,     l.linkedin],
    ["labOrcid",    l.orcid,        l.orcid],
    ["labScholar",  l.scholar,      l.scholar],
    ["labRg",       l.researchgate, l.researchgate],
    ["labHal",      l.hal,          l.hal],
    ["labCv",       l.cv,           l.cv]
  ];
  el("coord").innerHTML = lignes.filter(function (x) { return !vide(x[1]); }).map(function (x) {
    var texte = x[1].replace(/^https?:\/\/(www\.)?/, "");
    return '<li><span class="lab">' + t(x[0]) + '</span><span class="val"><a href="' +
      esc(x[2]) + '"' + (x[2].indexOf("mailto") === 0 ? "" : ' target="_blank" rel="noopener"') + ">" +
      esc(texte) + "</a></span></li>";
  }).join("");

  var pd = S.pied || {};
  el("footLicence").textContent  = tr(pd.licence);
  el("footMentions").textContent = tr(pd.mentions);
  el("copy").textContent = "© " + new Date().getFullYear() + " " + ((S.profil && S.profil.nom) || "");
}

/* ───────────── Langue ───────────── */
function setLang(code) {
  LANG = code === "en" ? "en" : "fr";
  try { localStorage.setItem("langue", LANG); } catch (e) {}
  el("btnFr").classList.toggle("on", LANG === "fr");
  el("btnEn").classList.toggle("on", LANG === "en");
  toutRendre();
}
function toutRendre() {
  rendreTextesUI(); rendreProfil(); rendreAxes(); rendreCours();
  rendreFiltres(); rendreRessources(); rendrePublications(); rendreContact();
}

/* ───────────── Interactions ───────────── */
function init() {
  if (!window.SITE) {
    document.body.innerHTML = '<div style="max-width:640px;margin:80px auto;padding:0 24px;' +
      'font-family:sans-serif;line-height:1.7">' +
      "<h1>Le fichier data/contenu.js n'a pas pu être chargé.</h1>" +
      "<p>Vérifiez qu'il est bien présent et qu'il ne contient pas d'erreur de syntaxe " +
      "(virgule oubliée, guillemet non fermé). Ouvrez la console du navigateur (F12) " +
      "pour voir la ligne en cause.</p></div>";
    return;
  }
  var prefere = "fr";
  try { prefere = localStorage.getItem("langue") || (navigator.language || "fr").slice(0, 2); } catch (e) {}
  LANG = prefere === "en" ? "en" : "fr";
  el("btnFr").classList.toggle("on", LANG === "fr");
  el("btnEn").classList.toggle("on", LANG === "en");
  toutRendre();

  el("btnFr").addEventListener("click", function () { setLang("fr"); });
  el("btnEn").addEventListener("click", function () { setLang("en"); });

  el("rech").addEventListener("input", function (e) { requete = e.target.value; rendreRessources(); });

  var b = el("burger"), n = el("navLiens");
  b.addEventListener("click", function () {
    var ouvert = n.classList.toggle("ouvert");
    b.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
  n.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { n.classList.remove("ouvert"); b.setAttribute("aria-expanded", "false"); });
  });

  /* Surlignage de la section courante dans le menu (ignoré si non pris en charge) */
  if (typeof IntersectionObserver === "undefined") return;
  var sections = ["apropos", "recherche", "enseignements", "ressources", "publications", "contact"];
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      document.querySelectorAll(".nav-liens a").forEach(function (a) {
        a.classList.toggle("actif", a.getAttribute("href") === "#" + e.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (id) { var s = el(id); if (s) obs.observe(s); });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();

})();
