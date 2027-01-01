/**
 * PRÉPA PHYSIQUE — Les Gaulois MMA
 * Serveur de l'appli (Google Apps Script).
 *
 * À coller dans ta feuille Google Sheets : Extensions > Apps Script.
 * 1. Remplace COACH_EMAIL par ton adresse email.
 * 2. Lance la fonction « setup » une fois (bouton ▶ Exécuter) et accepte les autorisations.
 * 3. Déployer > Nouveau déploiement > Application Web
 *    - Exécuter en tant que : Moi
 *    - Qui peut accéder : Tout le monde
 *    Copie l'URL obtenue : c'est elle qu'on met dans l'appli.
 */

// ====== À RÉGLER ======
const COACH_EMAIL  = 'ton.email@gmail.com';   // ← ton adresse email
const COACH_PRENOM = 'Saïkou';
const NOM_APPLI    = 'Prépa Physique — Les Gaulois MMA';
// =======================

const DUREE_CONNEXION_JOURS = 180; // un élève reste connecté 6 mois
const DUREE_CODE_MIN = 15;         // un code email est valable 15 minutes

const TABLES = {
  Eleves:     ['email', 'prenom', 'role', 'actif', 'ajoute_le', 'nom', 'pdc', 'pdc_le'],
  Seances:    ['id', 'date', 'titre', 'notes', 'publiee', 'maj_le', 'modele_id', 'cycle', 'heure', 'auteur'],
  Exercices:  ['id', 'seance_id', 'ordre', 'nom', 'type', 'series', 'reps', 'charge', 'repos', 'notes', 'muscles', 'cycle', 'materiel', 'circuit', 'alts', 'opt'],
  Bibliotheque: ['cle', 'valeur'],
  Participants: ['seance_id', 'email', 'prenom', 'rejoint_le'],
  Resultats:  ['id', 'date', 'email', 'prenom', 'seance_id', 'exercice_id', 'exercice', 'type', 'serie', 'reps', 'poids', 'duree', 'saisi_le'],
  Codes:      ['email', 'hash', 'expire', 'essais', 'envoye_le'],
  Connexions: ['token', 'email', 'cree_le']
};
const TYPES = ['charge', 'reps', 'temps'];

/* ========================= INSTALLATION ========================= */

function setup() {
  const coach = norm(COACH_EMAIL);
  if (coach.indexOf('@') < 0 || coach === 'ton.email@gmail.com') {
    throw new Error('Remplace COACH_EMAIL par ton adresse email (en haut du script), enregistre, puis relance setup.');
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABLES).forEach(function (nom) {
    let sh = ss.getSheetByName(nom);
    if (!sh) sh = ss.insertSheet(nom);
    const cols = TABLES[nom];
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#1e232a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  ['Feuille 1', 'Sheet1', 'Feuille1'].forEach(function (n) {
    const f = ss.getSheetByName(n);
    if (f && f.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(f);
  });
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SEL')) props.setProperty('SEL', Utilities.getUuid() + Utilities.getUuid());

  const existe = lire('Eleves').find(function (r) { return r.email === coach; });
  if (existe) {
    existe.role = 'coach'; existe.actif = 'oui';
    majLigne('Eleves', existe._ligne, existe);
  } else {
    ajouter('Eleves', { email: coach, prenom: COACH_PRENOM, role: 'coach', actif: 'oui', ajoute_le: new Date().toISOString() });
  }
  ['Codes', 'Connexions', 'Bibliotheque'].forEach(function (n) { ss.getSheetByName(n).hideSheet(); });
  MailApp.getRemainingDailyQuota(); // déclenche l'autorisation d'envoi d'emails
  Logger.log('✅ Installation terminée. Coach : ' + coach);
}

/* ========================= ENTRÉES WEB ========================= */

function doGet() {
  return sortie({ ok: true, appli: NOM_APPLI, message: 'Le serveur fonctionne ✅' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return sortie({ ok: false, error: 'Requête invalide.' }); }
  try {
    const res = router(req) || {};
    res.ok = true;
    return sortie(res);
  } catch (err) {
    return sortie({ ok: false, error: String((err && err.message) || err), code: (err && err.code) || '' });
  }
}

function router(req) {
  const a = req.action, d = req.data || {};
  if (a === 'demanderCode') return demanderCode(d.email, d.prenom);
  if (a === 'verifierCode') return verifierCode(d.email, d.code, d.prenom, d.nom);

  const moi = utilisateur(req.token);
  switch (a) {
    case 'charger':           return charger(moi);
    case 'enregistrerSeries': return enregistrerSeries(moi, d.series);
    case 'supprimerResultat': return supprimerResultat(moi, d.id);
    case 'modifierResultat':  return modifierResultat(moi, d);
    case 'deconnexion':       return deconnexion(req.token);
    case 'enregistrerSeance': return enregistrerSeance(d.seance, moi);
    case 'supprimerSeance':   return supprimerSeance(d.id, moi);
    case 'ajouterEleve':      exigerCoach(moi); return ajouterEleve(d);
    case 'modifierEleve':     exigerCoach(moi); return modifierEleve(moi, d);
    case 'rejoindre':         return rejoindre(moi, d.seance_id);
    case 'monNom':            return monNom(moi, d.nom, d.prenom);
    case 'monPoids':          return monPoids(moi, d.pdc);
    case 'retirerParticipant': exigerCoach(moi); return retirerParticipant(d.seance_id, d.email);
    case 'enregistrerBiblio': exigerCoach(moi); return enregistrerBiblio(d.cle, d.valeur);
    case 'proposerExo':       return proposerExo(moi, d.exo);
    case 'majExercice':       exigerCoach(moi); return majExercice(d);
    case 'resultatsEleve':    exigerCoach(moi);
      return { results: lire('Resultats').filter(function (r) { return r.email === norm(d.email); }).map(propre) };
  }
  throw new Error('Action inconnue : ' + a);
}

/* ========================= CONNEXION ========================= */

function demanderCode(email, prenom) {
  email = norm(email);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Adresse email invalide.');
  let el = lire('Eleves').find(function (r) { return r.email === email; });
  if (el && el.actif !== 'oui') throw new Error('Ton accès a été désactivé. Vois avec ton coach.');
  if (!el) {
    prenom = txt(prenom, 40);
    if (!prenom) { const e = new Error('Première connexion : indique ton prénom.'); e.code = 'INSCRIPTION'; throw e; }
    el = { prenom: prenom };
  }

  const cache = CacheService.getScriptCache();
  const k = 'nb_' + hash(email).slice(0, 24);
  const nb = Number(cache.get(k) || 0);
  if (nb >= 6) throw new Error('Trop de demandes de code. Réessaie dans une heure.');

  const lock = verrou();
  let code;
  try {
    const ex = lire('Codes').find(function (r) { return r.email === email; });
    if (ex && Date.now() - Number(ex.envoye_le) < 40000) throw new Error('Un code vient d’être envoyé. Attends quelques secondes avant d’en redemander un.');
    code = String(Math.floor(100000 + Math.random() * 900000));
    const o = { email: email, hash: hash(email + '|' + code), expire: String(Date.now() + DUREE_CODE_MIN * 60000), essais: '0', envoye_le: String(Date.now()) };
    if (ex) majLigne('Codes', ex._ligne, o); else ajouter('Codes', o);
  } finally { lock.releaseLock(); }

  MailApp.sendEmail({
    to: email,
    name: NOM_APPLI,
    subject: code + ' — ton code de connexion',
    body: 'Salut ' + el.prenom + ',\n\nTon code de connexion : ' + code + '\nIl est valable ' + DUREE_CODE_MIN + ' minutes.\n\n' + NOM_APPLI,
    htmlBody: '<div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px;background:#0c0e11;color:#f2f4f7;border-radius:16px">' +
      '<p style="color:#ffd21f;font-weight:800;letter-spacing:2px;margin:0 0 16px">PRÉPA PHYSIQUE</p>' +
      '<p>Salut ' + escHtml(el.prenom) + ',</p><p>Ton code de connexion :</p>' +
      '<p style="font-size:36px;font-weight:800;letter-spacing:8px;margin:8px 0 16px">' + code + '</p>' +
      '<p style="color:#8b95a3;font-size:13px">Valable ' + DUREE_CODE_MIN + ' minutes. Si tu n’as rien demandé, ignore cet email.</p></div>'
  });
  cache.put(k, String(nb + 1), 3600);
  return { envoye: true };
}

function nomComplet(e) { return (String(e.prenom || '') + ' ' + String(e.nom || '')).trim(); }

function monNom(moi, nom, prenom) {
  nom = txt(nom, 40); if (!nom) throw new Error('Indique ton nom.');
  prenom = txt(prenom, 40);
  const lock = verrou();
  try { const ex = lire('Eleves').find(function (r) { return r.email === moi.email; }); if (ex) { ex.nom = nom; if (prenom) ex.prenom = prenom; majLigne('Eleves', ex._ligne, ex); } return { nom: nom, prenom: prenom || (ex ? ex.prenom : '') }; }
  finally { lock.releaseLock(); }
}

function poidsCorps(v) { const n = nombre(v, 0, 300); return n >= 30 ? String(Math.round(n * 10) / 10) : ''; }
function monPoids(moi, pdc) {
  const p = poidsCorps(pdc); if (!p) throw new Error('Indique ton poids de corps en kg.');
  const le = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM');
  const lock = verrou();
  try { const ex = lire('Eleves').find(function (r) { return r.email === moi.email; }); if (ex) { ex.pdc = p; ex.pdc_le = le; majLigne('Eleves', ex._ligne, ex); } return { pdc: p, pdc_le: le }; }
  finally { lock.releaseLock(); }
}

function verifierCode(email, code, prenom, nom) {
  email = norm(email);
  code = String(code || '').replace(/\D/g, '');
  const lock = verrou();
  try {
    const ex = lire('Codes').find(function (r) { return r.email === email; });
    if (!ex) throw new Error('Demande d’abord un code.');
    if (Date.now() > Number(ex.expire)) { supprimerLignes('Codes', [ex._ligne]); throw new Error('Code expiré. Redemande un code.'); }
    if (Number(ex.essais) >= 5) { supprimerLignes('Codes', [ex._ligne]); throw new Error('Trop d’essais. Redemande un code.'); }
    if (hash(email + '|' + code) !== ex.hash) {
      ex.essais = String(Number(ex.essais) + 1);
      majLigne('Codes', ex._ligne, ex);
      throw new Error('Code incorrect.');
    }
    supprimerLignes('Codes', [ex._ligne]);
    if (!lire('Eleves').some(function (r) { return r.email === email; })) {
      const pn = txt(prenom, 40) || email.split('@')[0];
      const nm = txt(nom, 40);
      ajouter('Eleves', { email: email, prenom: pn, nom: nm, role: 'eleve', actif: 'oui', ajoute_le: new Date().toISOString() });
      try { MailApp.sendEmail(norm(COACH_EMAIL), 'Prépa Physique : ' + (pn + ' ' + nm).trim() + ' vient de s’inscrire', (pn + ' ' + nm).trim() + ' (' + email + ') vient de créer son compte sur l’appli Prépa Physique.'); } catch (e) {}
    }
    const token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
    ajouter('Connexions', { token: hash(token), email: email, cree_le: String(Date.now()) });
    return { token: token };
  } finally { lock.releaseLock(); }
}

function utilisateur(token) {
  if (!token) throw erreurAuth('Connecte-toi.');
  const h = hash(String(token));
  const cache = CacheService.getScriptCache();
  let email = cache.get('t_' + h);
  if (!email) {
    const c = lire('Connexions').find(function (r) { return r.token === h; });
    if (!c || Date.now() - Number(c.cree_le) > DUREE_CONNEXION_JOURS * 864e5) throw erreurAuth();
    email = c.email;
    cache.put('t_' + h, email, 21600);
  }
  const el = lire('Eleves').find(function (r) { return r.email === email; });
  if (!el || el.actif !== 'oui') throw erreurAuth('Ton accès a été désactivé.');
  return { email: email, prenom: el.prenom, nom: el.nom || '', role: el.role === 'coach' ? 'coach' : 'eleve', pdc: el.pdc || '', pdc_le: el.pdc_le || '' };
}

function deconnexion(token) {
  const h = hash(String(token || ''));
  CacheService.getScriptCache().remove('t_' + h);
  const lock = verrou();
  try {
    const lignes = lire('Connexions').filter(function (r) { return r.token === h; }).map(function (r) { return r._ligne; });
    supprimerLignes('Connexions', lignes);
  } finally { lock.releaseLock(); }
  return {};
}

function exigerCoach(moi) {
  if (moi.role !== 'coach') throw new Error('Réservé au coach.');
}

/* ========================= DONNÉES ========================= */

function rejoindre(moi, sid) {
  sid = txt(sid, 60); if (!sid) throw new Error('Séance inconnue.');
  const lock = verrou();
  try {
    if (!lire('Participants').some(function (p) { return p.seance_id === sid && p.email === moi.email; }))
      ajouter('Participants', { seance_id: sid, email: moi.email, prenom: moi.prenom, rejoint_le: new Date().toISOString() });
    return {};
  } finally { lock.releaseLock(); }
}

function retirerParticipant(sid, email) {
  sid = txt(sid, 60); email = norm(email); if (!sid || !email) throw new Error('Participant inconnu.');
  const lock = verrou();
  try {
    supprimerLignes('Participants', lire('Participants').filter(function (p) { return p.seance_id === sid && p.email === email; }).map(function (p) { return p._ligne; }));
    supprimerLignes('Resultats', lire('Resultats').filter(function (r) { return r.seance_id === sid && r.email === email; }).map(function (r) { return r._ligne; }));
    return {};
  } finally { lock.releaseLock(); }
}

function ensemble(seances, tous, eleves, monEmail, coach) {
  const ids = {}, pren = {}, ens = {};
  seances.forEach(function (s) { ids[s.id] = true; });
  eleves.forEach(function (e) { pren[e.email] = nomComplet(e); });
  function add(sid, email) {
    if (!ids[sid]) return null;
    const g = ens[sid] || (ens[sid] = {});
    return g[email] || (g[email] = { prenom: pren[email] || email, moi: email === monEmail, email: coach ? email : '', sets: {} });
  }
  lire('Participants').forEach(function (p) { add(p.seance_id, p.email); });
  tous.forEach(function (r) { const e = add(r.seance_id, r.email); if (e) (e.sets[r.exercice_id] = e.sets[r.exercice_id] || []).push({ reps: r.reps, poids: r.poids, duree: r.duree, serie: r.serie }); });
  const out = {};
  Object.keys(ens).forEach(function (sid) { out[sid] = Object.keys(ens[sid]).map(function (e) { return ens[sid][e]; }); });
  return out;
}

function lireBiblio() {
  const out = {};
  lire('Bibliotheque').forEach(function (r) { try { out[r.cle] = JSON.parse(r.valeur); } catch (e) {} });
  return out;
}

function enregistrerBiblio(cle, valeur) {
  if (['exercices', 'formats', 'modeles', 'cats', 'ui', 'propositions'].indexOf(cle) < 0) throw new Error('Réglage inconnu.');
  valeur = String(valeur || '[]');
  if (valeur.length > 45000) throw new Error('Trop de données dans ce réglage.');
  JSON.parse(valeur);
  const lock = verrou();
  try {
    const ex = lire('Bibliotheque').find(function (r) { return r.cle === cle; });
    if (ex) majLigne('Bibliotheque', ex._ligne, { cle: cle, valeur: valeur }); else ajouter('Bibliotheque', { cle: cle, valeur: valeur });
    return {};
  } finally { lock.releaseLock(); }
}

// Un élève propose un exercice : il attend la validation du coach
function proposerExo(moi, exo) {
  exo = String(exo || '');
  if (exo.length > 4000) throw new Error('Exercice trop long.');
  const o = JSON.parse(exo);
  if (!o || !String(o.nom || '').trim()) throw new Error('Nom manquant.');
  const lock = verrou();
  try {
    const ex = lire('Bibliotheque').find(function (r) { return r.cle === 'propositions'; });
    let L = []; if (ex) { try { L = JSON.parse(ex.valeur) || []; } catch (e) { L = []; } }
    L.push({ id: Utilities.getUuid(), par: moi.email, prenom: nomComplet(moi) || moi.prenom || '', le: new Date().toISOString(), exo: o });
    const valeur = JSON.stringify(L.slice(-80));
    if (ex) majLigne('Bibliotheque', ex._ligne, { cle: 'propositions', valeur: valeur }); else ajouter('Bibliotheque', { cle: 'propositions', valeur: valeur });
    return {};
  } finally { lock.releaseLock(); }
}

// Périodisation : semaine 1 = celle du 1er samedi du mois, puis 2, 3, 4 (parfois 5) jusqu'au 1er samedi suivant
function premierSamedi(a, m) { const x = new Date(a, m, 1, 12); x.setDate(1 + (6 - x.getDay() + 7) % 7); return x; }
function semaineDe(date) {
  const p = String(date).split('-').map(Number), d = new Date(p[0], p[1] - 1, p[2], 12), dow = (d.getDay() + 6) % 7 + 1, sam = new Date(d);
  sam.setDate(d.getDate() + 6 - dow);
  let f = premierSamedi(sam.getFullYear(), sam.getMonth()); if (sam < f) f = premierSamedi(sam.getFullYear(), sam.getMonth() - 1);
  return Math.round((sam - f) / 6048e5) + 1;
}

// Crée automatiquement les séances programmées du jour (ex. « tous les mardis », éventuellement certaines semaines du mois)
function programmer(biblio) {
  const modeles = (biblio.modeles || []).filter(function (m) { return (m.jours || []).length; });
  if (!modeles.length) return;
  const jour = Number(Utilities.formatDate(new Date(), 'Europe/Paris', 'u')), date = aujourdhui();
  const semaine = semaineDe(date);
  const sems = function (m) { return (m.sem || []).map(Number); };
  const aFaire = modeles.filter(function (m) { return m.jours.map(Number).indexOf(jour) >= 0 && (!sems(m).length || sems(m).indexOf(semaine) >= 0); });
  if (!aFaire.length) return;
  const lock = verrou();
  try {
    const seances = lire('Seances');
    aFaire.forEach(function (m) {
      if (seances.some(function (x) { return x.modele_id === m.id && x.date === date; })) return;
      const sid = Utilities.getUuid();
      ajouter('Seances', { id: sid, date: date, titre: txt(m.titre, 120) || 'Séance', notes: txt(m.notes, 1000), publiee: 'oui', maj_le: new Date().toISOString(), modele_id: m.id, cycle: nombre(m.cycle, 0, 3600), heure: heureTxt(m.heure) });
      ajouterPlusieurs('Exercices', (m.exercices || []).slice(0, 50).map(function (x0, i) {
        const v = sems(m).length > 1 && x0.sv && x0.sv[String(semaine)], x = Object.assign({}, x0);
        if (v) ['series', 'reps', 'charge'].forEach(function (k) { if (v[k] != null) x[k] = v[k]; });
        return { id: Utilities.getUuid(), seance_id: sid, ordre: String(i + 1), nom: txt(x.nom, 80) || 'Exercice', type: TYPES.indexOf(x.type) >= 0 ? x.type : 'charge',
          series: nombre(x.series, 0, 50), reps: txt(x.reps, 30), charge: txt(x.charge, 40), repos: nombre(x.repos, 0, 3600), notes: txt(x.notes, 300), muscles: (x.muscles || []).join(','), cycle: nombre(x.cycle, 0, 3600), materiel: txt(x.materiel, 20), circuit: circuitTxt(x.circuit), alts: altsTxt(x.alts), opt: txt(x.opt, 40) };
      }));
    });
  } finally { lock.releaseLock(); }
}

function charger(moi) {
  const coach = moi.role === 'coach';
  const biblio = lireBiblio();
  programmer(biblio);
  if (!coach) biblio.propositions = (biblio.propositions || []).filter(function (p) { return p.par === moi.email; });
  const exos = lire('Exercices').map(function (x) { x.muscles = x.muscles ? x.muscles.split(',') : []; return x; });
  const seances = lire('Seances')
    .filter(function (s) { return s.auteur ? s.auteur === moi.email : (coach || s.publiee === 'oui'); })
    .map(function (s) {
      const o = propre(s);
      o.exercices = exos.filter(function (x) { return x.seance_id === s.id; })
        .sort(function (a, b) { return Number(a.ordre) - Number(b.ordre); })
        .map(propre);
      return o;
    })
    .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.maj_le < b.maj_le ? 1 : -1); });

  const eleves = lire('Eleves');
  const tous = lire('Resultats');
  const res = {
    me: moi,
    seances: seances,
    results: tous.filter(function (r) { return r.email === moi.email; }).map(propre),
    classement: classement(tous, eleves, moi.email, moi.role === 'coach'),
    biblio: biblio,
    ensemble: ensemble(seances, tous, eleves, moi.email, coach)
  };
  if (coach) {
    const compte = {};
    tous.forEach(function (r) { compte[r.email] = (compte[r.email] || 0) + 1; });
    res.eleves = eleves.map(function (e) { return { email: e.email, prenom: e.prenom, nom: e.nom || '', role: e.role, actif: e.actif, nb: compte[e.email] || 0, pdc: e.pdc || '', pdc_le: e.pdc_le || '' }; });
  }
  return res;
}

function score(r, type) {
  const p = Number(r.poids) || 0, n = Number(r.reps) || 0, d = Number(r.duree) || 0;
  if (type === 'charge') return (p > 0 && n > 0) ? (n <= 1 ? p : p * (1 + n / 30)) : 0;
  if (type === 'temps') return d;
  return n > 0 ? p * 1000 + n : 0;
}

function classement(tous, eleves, monEmail, estCoach) {
  const actifs = {}, pdcs = {};
  eleves.forEach(function (e) { if (e.actif === 'oui') { actifs[e.email] = nomComplet(e); pdcs[e.email] = Number(e.pdc) || 0; } });
  const groupes = {};
  tous.forEach(function (r) {
    if (!(r.email in actifs)) return;
    const k = cle(r.exercice);
    if (!k) return;
    const g = groupes[k] || (groupes[k] = { key: k, nom: r.exercice, type: r.type, dernier: '', lignes: [] });
    if (r.saisi_le >= g.dernier) { g.dernier = r.saisi_le; g.nom = r.exercice; g.type = r.type; }
    g.lignes.push(r);
  });
  return Object.keys(groupes).map(function (k) {
    const g = groupes[k], best = {};
    g.lignes.forEach(function (r) {
      if (r.type !== g.type) return;
      const s = score(r, g.type);
      if (s <= 0) return;
      if (!best[r.email] || s > best[r.email].score) {
        best[r.email] = { prenom: actifs[r.email], moi: r.email === monEmail, score: Math.round(s * 10) / 10, poids: r.poids, reps: r.reps, duree: r.duree, date: r.date, pdc: pdcs[r.email] || 0 };
        if (estCoach) best[r.email].email = r.email;
      }
    });
    const rows = Object.keys(best).map(function (e) { return best[e]; }).sort(function (a, b) { return b.score - a.score; });
    return { key: k, nom: g.nom, type: g.type, rows: rows };
  }).filter(function (g) { return g.rows.length; })
    .sort(function (a, b) { return a.nom.localeCompare(b.nom, 'fr'); });
}

function enregistrerSeries(moi, series) {
  if (!Array.isArray(series) || !series.length) return { ids: [] };
  if (series.length > 200) throw new Error('Trop de séries d’un coup.');
  const lock = verrou();
  try {
    const sh = feuille('Resultats');
    const last = sh.getLastRow();
    const existants = {};
    if (last > 1) sh.getRange(2, 1, last - 1, 1).getValues().forEach(function (r) { existants[String(r[0])] = true; });
    const nouveaux = [], ids = [];
    series.forEach(function (s) {
      const id = txt(s.id, 40);
      if (!id) return;
      ids.push(id);
      if (existants[id]) return;
      existants[id] = true;
      nouveaux.push({
        id: id,
        date: /^\d{4}-\d{2}-\d{2}$/.test(s.date) ? s.date : aujourdhui(),
        email: moi.email, prenom: moi.prenom,
        seance_id: txt(s.seance_id, 40), exercice_id: txt(s.exercice_id, 40),
        exercice: txt(s.exercice, 80), type: TYPES.indexOf(s.type) >= 0 ? s.type : 'charge',
        serie: nombre(s.serie, 0, 100), reps: nombre(s.reps, 0, 1000), poids: nombre(s.poids, 0, 1000), duree: nombre(s.duree, 0, 36000),
        saisi_le: new Date().toISOString()
      });
    });
    ajouterPlusieurs('Resultats', nouveaux);
    return { ids: ids };
  } finally { lock.releaseLock(); }
}

function supprimerResultat(moi, id) {
  const lock = verrou();
  try {
    const r = lire('Resultats').find(function (x) { return x.id === String(id); });
    if (!r) return {};
    if (r.email !== moi.email && moi.role !== 'coach') throw new Error('Tu ne peux supprimer que tes propres séries.');
    supprimerLignes('Resultats', [r._ligne]);
    return {};
  } finally { lock.releaseLock(); }
}

function modifierResultat(moi, d) {
  const lock = verrou();
  try {
    const r = lire('Resultats').find(function (x) { return x.id === String(d.id); });
    if (!r) throw new Error('Série introuvable.');
    if (r.email !== moi.email && moi.role !== 'coach') throw new Error('Tu ne peux modifier que tes propres séries.');
    r.reps = nombre(d.reps, 0, 1000); r.poids = nombre(d.poids, 0, 1000); r.duree = nombre(d.duree, 0, 36000);
    majLigne('Resultats', r._ligne, r);
    return {};
  } finally { lock.releaseLock(); }
}

function enregistrerSeance(s, moi) {
  if (!s || !s.id) throw new Error('Séance invalide.');
  const coach = moi.role === 'coach';
  const lock = verrou();
  try {
    const id = txt(s.id, 40);
    const avant = lire('Seances').find(function (r) { return r.id === id; });
    if (coach && avant && avant.auteur) throw new Error('Cette séance appartient à un élève.');
    if (!coach && avant && avant.auteur !== moi.email) throw new Error('Cette séance appartient au coach.');
    const o = {
      id: id,
      date: /^\d{4}-\d{2}-\d{2}$/.test(s.date) ? s.date : aujourdhui(),
      titre: txt(s.titre, 120) || 'Séance',
      notes: txt(s.notes, 1000),
      publiee: coach && (s.publiee === true || s.publiee === 'oui') ? 'oui' : 'non',
      maj_le: new Date().toISOString(),
      modele_id: txt(s.modele_id, 60),
      cycle: nombre(s.cycle, 0, 3600),
      heure: heureTxt(s.heure),
      auteur: coach ? '' : moi.email
    };
    const ex = lire('Seances').find(function (r) { return r.id === id; });
    if (ex) majLigne('Seances', ex._ligne, o); else ajouter('Seances', o);
    supprimerLignes('Exercices', lire('Exercices').filter(function (x) { return x.seance_id === id; }).map(function (x) { return x._ligne; }));
    const exos = (s.exercices || []).slice(0, 50).map(function (x, i) {
      return {
        id: txt(x.id, 40) || Utilities.getUuid(), seance_id: id, ordre: String(i + 1),
        nom: txt(x.nom, 80) || 'Exercice', type: TYPES.indexOf(x.type) >= 0 ? x.type : 'charge',
        series: nombre(x.series, 0, 50), reps: txt(x.reps, 30), charge: txt(x.charge, 40),
        repos: nombre(x.repos, 0, 3600), notes: txt(x.notes, 300),
        muscles: (Array.isArray(x.muscles) ? x.muscles : []).map(function (m) { return txt(m, 20); }).join(','),
        cycle: nombre(x.cycle, 0, 3600),
        materiel: txt(x.materiel, 20),
        circuit: circuitTxt(x.circuit),
        alts: altsTxt(x.alts),
        opt: txt(x.opt, 40)
      };
    });
    ajouterPlusieurs('Exercices', exos);
    return {};
  } finally { lock.releaseLock(); }
}

function supprimerSeance(id, moi) {
  const lock = verrou();
  try {
    const s = lire('Seances').find(function (x) { return x.id === id; });
    if (s && moi.role !== 'coach' && s.auteur !== moi.email) throw new Error('Réservé au coach.');
    if (s && moi.role === 'coach' && s.auteur) throw new Error('Cette séance appartient à un élève.');
    supprimerLignes('Exercices', lire('Exercices').filter(function (x) { return x.seance_id === id; }).map(function (x) { return x._ligne; }));
    supprimerLignes('Seances', lire('Seances').filter(function (x) { return x.id === id; }).map(function (x) { return x._ligne; }));
    return {};
  } finally { lock.releaseLock(); }
}

function ajouterEleve(d) {
  const email = norm(d.email), prenom = txt(d.prenom, 40);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Adresse email invalide.');
  if (!prenom) throw new Error('Indique un prénom.');
  const lock = verrou();
  try {
    const ex = lire('Eleves').find(function (r) { return r.email === email; });
    const nm = txt(d.nom, 40);
    if (ex) { ex.prenom = prenom; if (nm) ex.nom = nm; ex.actif = 'oui'; majLigne('Eleves', ex._ligne, ex); }
    else ajouter('Eleves', { email: email, prenom: prenom, nom: nm, role: 'eleve', actif: 'oui', ajoute_le: new Date().toISOString() });
    return {};
  } finally { lock.releaseLock(); }
}

function modifierEleve(moi, d) {
  const email = norm(d.email);
  const lock = verrou();
  try {
    const ex = lire('Eleves').find(function (r) { return r.email === email; });
    if (!ex) throw new Error('Élève introuvable.');
    if (d.prenom !== undefined && txt(d.prenom, 40)) ex.prenom = txt(d.prenom, 40);
    if (d.nom !== undefined) ex.nom = txt(d.nom, 40);
    if (d.pdc !== undefined) ex.pdc = poidsCorps(d.pdc);
    if (d.actif !== undefined) {
      if (email === moi.email) throw new Error('Tu ne peux pas te désactiver toi-même.');
      ex.actif = d.actif ? 'oui' : 'non';
    }
    majLigne('Eleves', ex._ligne, ex);
    return {};
  } finally { lock.releaseLock(); }
}

/* ========================= OUTILS ========================= */

const ENTETES_OK = {};
function feuille(nom) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nom);
  if (!sh) throw new Error('Feuille « ' + nom + ' » introuvable : lance setup() dans Apps Script.');
  if (!ENTETES_OK[nom] && TABLES[nom]) {
    ENTETES_OK[nom] = true;
    const cols = TABLES[nom], h = sh.getRange(1, 1, 1, cols.length).getValues()[0];
    cols.forEach(function (c, i) { if (!String(h[i] || '').trim()) sh.getRange(1, i + 1).setValue(c); });
  }
  return sh;
}
function heureTxt(h) { h = String(h || '').trim(); return /^\d{1,2}:\d{2}$/.test(h) ? h : ''; }
function altsTxt(a) {
  if (typeof a === 'string') { const t = a.trim(); if (t.charAt(0) === '[') { try { a = JSON.parse(t); } catch (e) { a = []; } } else a = t ? t.split('|') : []; }
  if (!Array.isArray(a)) return '';
  const L = a.slice(0, 6).map(function (o) {
    if (typeof o === 'string') o = { nom: o };
    return { nom: txt(o.nom, 80), type: TYPES.indexOf(o.type) >= 0 ? o.type : '', materiel: txt(o.materiel, 20), charge: txt(o.charge, 40), reps: txt(o.reps, 30) };
  }).filter(function (o) { return o.nom; });
  return L.length ? JSON.stringify(L) : '';
}

function lire(nom) {
  const sh = feuille(nom), cols = TABLES[nom], last = sh.getLastRow();
  if (last < 2) return [];
  const tz = Session.getScriptTimeZone();
  return sh.getRange(2, 1, last - 1, cols.length).getValues().map(function (row, i) {
    const o = { _ligne: i + 2 };
    cols.forEach(function (c, j) {
      let v = row[j];
      if (v instanceof Date) v = Utilities.formatDate(v, tz, 'yyyy-MM-dd');
      o[c] = (v === null || v === undefined) ? '' : String(v).trim();
    });
    return o;
  }).filter(function (o) { return o[cols[0]] !== ''; });
}

function ajouterPlusieurs(nom, objs) {
  if (!objs.length) return;
  const sh = feuille(nom), cols = TABLES[nom];
  const rows = objs.map(function (o) { return cols.map(function (c) { return cellule(o[c]); }); });
  const r = sh.getRange(sh.getLastRow() + 1, 1, rows.length, cols.length);
  r.setNumberFormat('@');
  r.setValues(rows);
}
function ajouter(nom, o) { ajouterPlusieurs(nom, [o]); }

function majLigne(nom, ligne, o) {
  const cols = TABLES[nom];
  const r = feuille(nom).getRange(ligne, 1, 1, cols.length);
  r.setNumberFormat('@');
  r.setValues([cols.map(function (c) { return cellule(o[c]); })]);
}

function supprimerLignes(nom, lignes) {
  const sh = feuille(nom);
  lignes.slice().sort(function (a, b) { return b - a; }).forEach(function (l) { sh.deleteRow(l); });
}

function cellule(v) { return (v === undefined || v === null) ? '' : String(v); }
function propre(o) { const c = {}; Object.keys(o).forEach(function (k) { if (k !== '_ligne') c[k] = o[k]; }); return c; }
function norm(e) { return String(e || '').trim().toLowerCase(); }
function txt(s, max) { return String(s === undefined || s === null ? '' : s).replace(/^[=+@]+/, '').trim().slice(0, max || 200); }
function nombre(v, min, max) {
  let n = parseFloat(String(v === undefined ? '' : v).replace(',', '.'));
  if (!isFinite(n)) n = 0;
  n = Math.min(max, Math.max(min, n));
  return String(Math.round(n * 100) / 100);
}
function cle(n) { return String(n || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
function aujourdhui() { return Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd'); }
function verrou() { const l = LockService.getScriptLock(); l.waitLock(20000); return l; }
function erreurAuth(msg) { const e = new Error(msg || 'Session expirée, reconnecte-toi.'); e.code = 'AUTH'; return e; }
function escHtml(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function hash(s) {
  const sel = PropertiesService.getScriptProperties().getProperty('SEL') || '';
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sel + s, Utilities.Charset.UTF_8)
    .map(function (b) { return ((b + 256) % 256).toString(16).padStart(2, '0'); }).join('');
}
function sortie(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Paramètres d'un circuit (exos enchaînés), stockés en JSON court. */
function circuitTxt(c) {
  if (!c) return '';
  if (typeof c === 'string') { try { c = JSON.parse(c); } catch (e) { return ''; } }
  if (!c || !c.id) return '';
  return JSON.stringify({ id: txt(c.id, 40), nom: txt(c.nom, 60), mode: c.mode === 'reps' ? 'reps' : 'temps', tours: nombre(c.tours, 1, 50), work: nombre(c.work, 0, 3600), rest: nombre(c.rest, 0, 3600), trest: nombre(c.trest, 0, 3600), cycle: nombre(c.cycle, 0, 3600), prep: nombre(c.prep, 0, 600) });
}

/** Renomme / met à jour un exercice partout : toutes les séances et tout l'historique des scores. */
function majExercice(d) {
  const ancien = cle(d.ancien), nom = txt(d.nom, 80);
  if (!ancien || !nom) throw new Error('Nom manquant');
  const muscles = Array.isArray(d.muscles) ? d.muscles.map(function (m) { return txt(m, 20); }).join(',') : null;
  const materiel = d.materiel !== undefined && d.materiel !== null ? txt(d.materiel, 20) : null, ancienMat = txt(d.ancienMateriel, 20);
  majColonnes('Exercices', 'nom', ancien, function (o) { o.nom = nom; if (muscles !== null) o.muscles = muscles; if (materiel !== null && (!o.materiel || o.materiel === ancienMat)) o.materiel = materiel; });
  if (cle(nom) !== ancien) majColonnes('Resultats', 'exercice', ancien, function (o) { o.exercice = nom; });
  return {};
}
function majColonnes(nomFeuille, col, ancien, fn) {
  const sh = feuille(nomFeuille), cols = TABLES[nomFeuille], last = sh.getLastRow();
  if (last < 2) return 0;
  const r = sh.getRange(2, 1, last - 1, cols.length), v = r.getValues(), j = cols.indexOf(col);
  let n = 0;
  v.forEach(function (row, i) {
    if (cle(row[j]) !== ancien) return;
    const o = {}; cols.forEach(function (c, k) { o[c] = String(row[k]); });
    fn(o); v[i] = cols.map(function (c) { return cellule(o[c]); }); n++;
  });
  if (n) { r.setNumberFormat('@'); r.setValues(v); }
  return n;
}
