/* ============================================
   EXPERIENCE ROMAGNA - Shared JavaScript
   Peace and Good People ODV
   ============================================ */

// === LANGUAGE SYSTEM ===
const LANG_CONFIG = {
  nav: {
    home:      { it:'Home', en:'Home', de:'Start', fr:'Accueil' },
    percorsi:  { it:'Percorsi', en:'Trails', de:'Wege', fr:'Parcours' },
    occasioni: { it:'Occasioni', en:'Occasions', de:'Anlässe', fr:'Occasions' },
    missione:  { it:'La Nostra Missione', en:'Our Mission', de:'Unsere Mission', fr:'Notre Mission' },
    contatti:  { it:'Contatti', en:'Contact', de:'Kontakt', fr:'Contact' },
    dove:      { it:'Dove Siamo', en:'Where We Are', de:'Wo Wir Sind', fr:'Où Nous Sommes' },
  },
  cta1: { it:'Prenota Gratis', en:'Book for Free', de:'Kostenlos Buchen', fr:'Réserver Gratuitement' },
  cta2: { it:'Scopri le Esperienze', en:'Discover Experiences', de:'Erlebnisse Entdecken', fr:'Découvrir les Expériences' },
  wa:   { it:'Scrivici su WhatsApp', en:'WhatsApp Us', de:'WhatsApp schreiben', fr:'Nous écrire sur WhatsApp' },
  titles: {
    index:     {
      it: 'Experience Romagna – Esperienze Gratuite nella Valle del Sorsa, Cesena',
      en: 'Experience Romagna – Free Authentic Experiences in the Sorsa Valley, Italy',
      de: 'Experience Romagna – Kostenlose Erlebnisse im Sorsa-Tal, Cesena, Italien',
      fr: 'Experience Romagna – Expériences Gratuites dans la Vallée du Sorsa, Italie',
    },
    percorsi: {
      it: 'Percorsi Valle del Sorsa – Trekking, Vigneto, Cucina | Experience Romagna',
      en: 'Trails & Activities in the Sorsa Valley | Experience Romagna',
      de: 'Wege & Aktivitäten im Sorsa-Tal | Experience Romagna',
      fr: 'Parcours & Activités dans la Vallée du Sorsa | Experience Romagna',
    },
    occasioni: {
      it: 'Occasioni Speciali in Romagna – Famiglia, Coppia, Amici | Experience Romagna',
      en: 'Special Occasions in Romagna – Family, Couples, Friends | Experience Romagna',
      de: 'Besondere Anlässe in der Romagna | Experience Romagna',
      fr: 'Occasions Spéciales en Romagne | Experience Romagna',
    },
    missione: {
      it: 'La Nostra Missione – Peace and Good People ODV | Experience Romagna',
      en: 'Our Mission – Peace and Good People ODV | Experience Romagna',
      de: 'Unsere Mission – Peace and Good People ODV | Experience Romagna',
      fr: 'Notre Mission – Peace and Good People ODV | Experience Romagna',
    },
    trekking: {
      it: 'Trekking nella Valle del Sorsa, Cesena – Percorsi Gratuiti | Experience Romagna',
      en: 'Trekking in the Sorsa Valley, Cesena – Free Trails | Experience Romagna',
      de: 'Wandern im Sorsa-Tal, Cesena – Kostenlose Wege | Experience Romagna',
      fr: 'Randonnée dans la Vallée du Sorsa, Cesena – Parcours Gratuits | Experience Romagna',
    },
    vendemmia: {
      it: 'Vendemmia e Vigneto Sangiovese a Cesena – Esperienza Gratuita | Experience Romagna',
      en: 'Grape Harvest and Sangiovese Vineyard in Cesena – Free Experience | Experience Romagna',
      de: 'Weinlese und Sangiovese-Weinberg in Cesena – Kostenloses Erlebnis | Experience Romagna',
      fr: 'Vendange et Vignoble Sangiovese à Cesena – Expérience Gratuite | Experience Romagna',
    },
    cucina: {
      it: 'Cucina Romagnola a Cesena – Sfoglia, Cappelletti e Piadina | Experience Romagna',
      en: 'Romagna Cooking in Cesena – Sfoglia, Cappelletti and Piadina | Experience Romagna',
      de: 'Romagna-Küche in Cesena – Sfoglia, Cappelletti und Piadina | Experience Romagna',
      fr: 'Cuisine Romagnole à Cesena – Sfoglia, Cappelletti et Piadina | Experience Romagna',
    },
    'pasta-lab': {
      it: 'Pasta Lab in Romagna – Cappelletti, Passatelli, Piadina | Experience Romagna',
      en: 'Pasta Lab in Romagna – Cappelletti, Passatelli, Piadina | Experience Romagna',
      de: 'Pasta Lab in der Romagna – Cappelletti, Passatelli, Piadina | Experience Romagna',
      fr: 'Pasta Lab en Romagne – Cappelletti, Passatelli, Piadina | Experience Romagna',
    },
    orto: {
      it: 'Orto Biologico nella Valle del Sorsa, Cesena | Experience Romagna',
      en: 'Organic Garden in the Sorsa Valley, Cesena | Experience Romagna',
      de: 'Bio-Garten im Sorsa-Tal, Cesena | Experience Romagna',
      fr: 'Jardin Biologique dans la Vallée du Sorsa, Cesena | Experience Romagna',
    },
    'team-building': {
      it: 'Team Building Aziendale in Romagna, Cesena – Gratuito | Experience Romagna',
      en: 'Corporate Team Building in Romagna, Cesena – Free | Experience Romagna',
      de: 'Firmen-Teambuilding in der Romagna, Cesena – Kostenlos | Experience Romagna',
      fr: 'Team Building d\'Entreprise en Romagne, Cesena – Gratuit | Experience Romagna',
    },
    'dove-siamo': {
      it: 'Dove Siamo e Come Arrivare – Valle del Sorsa, Cesena | Experience Romagna',
      en: 'Where We Are and How to Get Here – Sorsa Valley, Cesena | Experience Romagna',
      de: 'Wo Wir Sind und Anfahrt – Sorsa-Tal, Cesena | Experience Romagna',
      fr: 'Où Nous Sommes et Comment Arriver – Vallée du Sorsa, Cesena | Experience Romagna',
    },
    privacy: {
      it: 'Privacy & Cookie Policy | Experience Romagna',
      en: 'Privacy & Cookie Policy | Experience Romagna',
      de: 'Datenschutz & Cookie-Richtlinie | Experience Romagna',
      fr: 'Politique de Confidentialité & Cookies | Experience Romagna',
    },
  },
  descriptions: {
    index: { it: 'Esperienze autentiche e gratuite nella Valle del Sorsa: trekking, vendemmia, cucina romagnola, orto biologico. Progetto gratuito di Peace and Good People ODV. A due passi da Cesenatico.', en: 'Authentic, free experiences in the Sorsa Valley: trekking, grape harvest, Romagna cooking, organic garden. A free project by Peace and Good People ODV. A stone\'s throw from Cesenatico.', de: 'Authentische, kostenlose Erlebnisse im Sorsa-Tal: Wandern, Weinlese, Romagna-Küche, Bio-Garten. Ein kostenloses Projekt von Peace and Good People ODV. Nur wenige Schritte von Cesenatico entfernt.', fr: 'Expériences authentiques et gratuites dans la Vallée du Sorsa : randonnée, vendange, cuisine romagnole, jardin biologique. Un projet gratuit de Peace and Good People ODV. À deux pas de Cesenatico.' },
    percorsi: { it: 'Tutti i percorsi gratuiti nella Valle del Sorsa: trekking 30min/1h/2h nei calanchi, vigneto Sangiovese, oliveto, cucina romagnola, orto bio, trattore, chiese di Tessello e LuogoRaro. Adatti a tutte le età.', en: 'All the free trails in the Sorsa Valley: 30min/1h/2h trekking in the badlands, Sangiovese vineyard, olive grove, Romagna cooking, organic garden, tractor, Tessello and LuogoRaro churches. Suitable for all ages.', de: 'Alle kostenlosen Wege im Sorsa-Tal: Wandern 30 Min./1 Std./2 Std. in den Calanchi, Sangiovese-Weinberg, Olivenhain, Romagna-Küche, Bio-Garten, Traktor, Kirchen Tessello und LuogoRaro. Für alle Altersgruppen geeignet.', fr: 'Tous les parcours gratuits dans la Vallée du Sorsa : randonnée 30min/1h/2h dans les calanchi, vignoble Sangiovese, oliveraie, cuisine romagnole, jardin bio, tracteur, églises de Tessello et LuogoRaro. Pour tous les âges.' },
    occasioni: { it: 'Giornate su misura nella Valle del Sorsa per ogni occasione: famiglia con bambini, coppia romantica, addio al celibato/nubilato, compleanno, team building aziendale. Tutto gratuito, di provvidenza.', en: 'Tailor-made days in the Sorsa Valley for every occasion: family with children, romantic couple, bachelor/bachelorette party, birthday, corporate team building. All free, by providence.', de: 'Maßgeschneiderte Tage im Sorsa-Tal für jeden Anlass: Familie mit Kindern, romantisches Paar, Junggesellenabschied, Geburtstag, Firmen-Teambuilding. Alles kostenlos, aus Vorsehung.', fr: 'Journées sur mesure dans la Vallée du Sorsa pour chaque occasion : famille avec enfants, couple romantique, enterrement de vie de garçon/jeune fille, anniversaire, team building d\'entreprise. Tout gratuit, par providence.' },
    missione: { it: 'Experience Romagna è un progetto gratuito di provvidenza di Peace and Good People ODV. Il ricavato sostiene la missione francescana a Juba, Sud Sudan, guidata da Frate Federico Gandolfi di Cesena.', en: 'Experience Romagna is a free providence project by Peace and Good People ODV. Proceeds support the Franciscan mission in Juba, South Sudan, led by Brother Federico Gandolfi from Cesena.', de: 'Experience Romagna ist ein kostenloses Vorsehungsprojekt von Peace and Good People ODV. Die Einnahmen unterstützen die franziskanische Mission in Juba, Südsudan, geleitet von Bruder Federico Gandolfi aus Cesena.', fr: 'Experience Romagna est un projet gratuit de providence de Peace and Good People ODV. Les recettes soutiennent la mission franciscaine à Juba, Soudan du Sud, guidée par Frère Federico Gandolfi de Cesena.' },
    trekking: { it: 'Tre percorsi di trekking gratuiti tra i calanchi della Valle del Sorsa, Cesena: Passeggiata del Cuore 30 minuti, Calanchi e Chiesa di Tessello 1 ora, Grande Anello 2 ore. Per tutte le età.', en: 'Three free trekking trails through the badlands of the Sorsa Valley, Cesena: the 30-minute Heart Walk, the 1-hour Badlands and Tessello Church trail, the 2-hour Grand Loop. For all ages.', de: 'Drei kostenlose Wanderwege durch die Calanchi des Sorsa-Tals bei Cesena: Herzspaziergang 30 Minuten, Calanchi und Kirche Tessello 1 Stunde, Große Runde 2 Stunden. Für alle Altersgruppen.', fr: 'Trois parcours de randonnée gratuits dans les calanchi de la Vallée du Sorsa, Cesena : Promenade du Cœur 30 minutes, Calanchi et Église de Tessello 1 heure, Grande Boucle 2 heures. Pour tous les âges.' },
    vendemmia: { it: 'Visita guidata al vigneto Sangiovese nella Valle del Sorsa, Cesena: ciclo della vite, degustazione del vino di casa e, in estate e autunno, vendemmia con le tue mani. Esperienza gratuita.', en: 'Guided visit to the Sangiovese vineyard in the Sorsa Valley, Cesena: the vine cycle, tasting of house wine and, in summer and autumn, grape harvest with your own hands. Free experience.', de: 'Geführte Besichtigung des Sangiovese-Weinbergs im Sorsa-Tal bei Cesena: Rebenkreislauf, Verkostung des Hausweins und im Sommer und Herbst Weinlese mit eigenen Händen. Kostenloses Erlebnis.', fr: 'Visite guidée du vignoble Sangiovese dans la Vallée du Sorsa, Cesena : cycle de la vigne, dégustation du vin maison et, en été et automne, vendange avec vos propres mains. Expérience gratuite.' },
    cucina: { it: 'Impara la cucina romagnola nella Valle del Sorsa, Cesena: sfoglia tirata a mano, tagliatelle, cappelletti, passatelli, piadina e crescioni, con le uova raccolte dal pollaio. Esperienza gratuita.', en: 'Learn Romagna cooking in the Sorsa Valley, Cesena: hand-rolled sfoglia, tagliatelle, cappelletti, passatelli, piadina and crescioni, with eggs collected from the henhouse. Free experience.', de: 'Lernen Sie die Romagna-Küche im Sorsa-Tal bei Cesena: handgerollte Sfoglia, Tagliatelle, Cappelletti, Passatelli, Piadina und Crescioni, mit Eiern aus dem Hühnerstall. Kostenloses Erlebnis.', fr: 'Apprenez la cuisine romagnole dans la Vallée du Sorsa, Cesena : sfoglia tirée à la main, tagliatelle, cappelletti, passatelli, piadina et crescioni, avec les œufs ramassés au poulailler. Expérience gratuite.' },
    'pasta-lab': { it: 'Pasta Lab: il laboratorio per imparare a fare cappelletti, passatelli, tagliatelle, piadina e crescioni, la vera cucina romagnola. In collina nella Valle del Sorsa e presto anche a Cesenatico.', en: 'Pasta Lab: the workshop to learn how to make cappelletti, passatelli, tagliatelle, piadina and crescioni, true Romagna cooking. In the hills of the Sorsa Valley and soon also in Cesenatico.', de: 'Pasta Lab: die Werkstatt, um Cappelletti, Passatelli, Tagliatelle, Piadina und Crescioni zu machen, die echte Romagna-Küche. In den Hügeln des Sorsa-Tals und bald auch in Cesenatico.', fr: 'Pasta Lab : l\'atelier pour apprendre à faire cappelletti, passatelli, tagliatelle, piadina et crescioni, la vraie cuisine romagnole. Dans les collines de la Vallée du Sorsa et bientôt aussi à Cesenatico.' },
    orto: { it: 'Semina, cura e raccolta nell\'orto biologico della Valle del Sorsa, Cesena: pomodori, zucchine, lattuga e cetrioli, e torni a casa con le verdure raccolte da te. Esperienza gratuita.', en: 'Sowing, caring and harvesting in the organic garden of the Sorsa Valley, Cesena: tomatoes, zucchini, lettuce and cucumbers, and you go home with the vegetables you picked. Free experience.', de: 'Säen, Pflegen und Ernten im Bio-Garten des Sorsa-Tals bei Cesena: Tomaten, Zucchini, Salat und Gurken, und Sie gehen mit dem selbst geernteten Gemüse nach Hause. Kostenloses Erlebnis.', fr: 'Semis, entretien et récolte dans le jardin biologique de la Vallée du Sorsa, Cesena : tomates, courgettes, laitue et concombres, et vous repartez avec les légumes que vous avez récoltés. Expérience gratuite.' },
    'team-building': { it: 'Team building aziendale nella Valle del Sorsa, Cesena: cucinare insieme, camminare tra i calanchi e condividere la tavola. Giornata su misura e gratuita, il ricavato sostiene la missione a Juba.', en: 'Corporate team building in the Sorsa Valley, Cesena: cooking together, walking through the badlands and sharing the table. A tailor-made, free day; proceeds support the mission in Juba.', de: 'Firmen-Teambuilding im Sorsa-Tal bei Cesena: gemeinsam kochen, durch die Calanchi wandern und den Tisch teilen. Ein maßgeschneiderter, kostenloser Tag; die Einnahmen unterstützen die Mission in Juba.', fr: 'Team building d\'entreprise dans la Vallée du Sorsa, Cesena : cuisiner ensemble, marcher dans les calanchi et partager la table. Une journée sur mesure et gratuite ; les recettes soutiennent la mission à Juba.' },
    'dove-siamo': { it: 'Experience Romagna si trova in Via Razzolo 583, 47522 Cesena (FC), nella Valle del Sorsa, a pochi chilometri da Cesena e dalla Riviera di Cesenatico. Indirizzo, mappa e indicazioni per arrivare.', en: 'Experience Romagna is at Via Razzolo 583, 47522 Cesena (FC), in the Sorsa Valley, a few kilometres from Cesena and the Cesenatico Riviera. Address, map and directions to get here.', de: 'Experience Romagna befindet sich in der Via Razzolo 583, 47522 Cesena (FC), im Sorsa-Tal, wenige Kilometer von Cesena und der Riviera von Cesenatico entfernt. Adresse, Karte und Anfahrt.', fr: 'Experience Romagna se trouve Via Razzolo 583, 47522 Cesena (FC), dans la Vallée du Sorsa, à quelques kilomètres de Cesena et de la Riviera de Cesenatico. Adresse, carte et itinéraire pour arriver.' }
  }
};

function setLang(lang, page) {
  // On a static single-language page (e.g. /en/percorsi.html), refuse to
  // switch to a language that is not in the DOM: the language switcher
  // navigates to the corresponding static page instead of calling setLang.
  // Without this guard, applying a saved/browser language would hide the
  // only language present and leave the page blank.
  const present = pageLangsPresent();
  if (present.size === 1 && !present.has(lang)) return;

  // Show/hide data-lang blocks
  document.querySelectorAll('[data-lang]').forEach(el => el.classList.remove('active'));
  document.querySelectorAll(`[data-lang="${lang}"]`).forEach(el => el.classList.add('active'));

  // Show/hide inline .il spans
  document.querySelectorAll('.il').forEach(el => el.classList.remove('active'));
  document.querySelectorAll(`[data-li="${lang}"]`).forEach(el => el.classList.add('active'));

  // Lang bar buttons
  document.querySelectorAll('.lang-bar button').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('btn-' + lang);
  if (btn) btn.classList.add('active');

  // Nav links text
  const navMap = {
    'nav-home': LANG_CONFIG.nav.home[lang],
    'nav-percorsi': LANG_CONFIG.nav.percorsi[lang],
    'nav-occasioni': LANG_CONFIG.nav.occasioni[lang],
    'nav-missione': LANG_CONFIG.nav.missione[lang],
    'nav-contatti': LANG_CONFIG.nav.contatti[lang],
    'nav-dove': LANG_CONFIG.nav.dove[lang],
  };
  Object.entries(navMap).forEach(([id, text]) => {
    document.querySelectorAll('.' + id).forEach(el => el.textContent = text);
  });

  // CTA buttons
  const cta1 = document.getElementById('cta1');
  const cta2 = document.getElementById('cta2');
  if (cta1) cta1.textContent = LANG_CONFIG.cta1[lang];
  if (cta2) cta2.textContent = LANG_CONFIG.cta2[lang];

  // WhatsApp button text
  const waText = document.querySelector('.wa-text');
  if (waText) waText.textContent = LANG_CONFIG.wa[lang];

  // Page title
  const pageKey = page || 'index';
  if (LANG_CONFIG.titles[pageKey]) {
    document.title = LANG_CONFIG.titles[pageKey][lang];
  }

  // Meta description (per-page, per-language; falls back to Italian where no translation exists yet)
  const pageKeyDesc = page || 'index';
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && LANG_CONFIG.descriptions && LANG_CONFIG.descriptions[pageKeyDesc] && LANG_CONFIG.descriptions[pageKeyDesc][lang]) {
    metaDesc.setAttribute('content', LANG_CONFIG.descriptions[pageKeyDesc][lang]);
  }

  // HTML lang attribute
  document.documentElement.lang = lang;

  // Save preference
  localStorage.setItem('er_lang', lang);
}

// Languages actually present in this page's DOM (data-lang attributes).
// Root pages (index.html, ...) contain all 4; static pages in /en/, /de/,
// /fr/ contain only their own language.
function pageLangsPresent() {
  const langs = new Set();
  document.querySelectorAll('[data-lang]').forEach(el => langs.add(el.getAttribute('data-lang')));
  return langs;
}

function initLang(page) {
  const supported = ['it', 'en', 'de', 'fr'];
  const present = pageLangsPresent();
  // Static single-language page (e.g. /en/percorsi.html): the page's own
  // language wins. A saved preference or the browser language must NOT be
  // applied here, otherwise setLang would hide the only language in the DOM.
  if (present.size === 1) {
    const only = [...present][0];
    if (supported.includes(only)) { setLang(only, page); return; }
  }
  const saved = localStorage.getItem('er_lang');
  const browser = navigator.language.substring(0, 2).toLowerCase();
  const lang = supported.includes(saved) ? saved
             : supported.includes(browser) ? browser
             : 'en';
  setLang(lang, page);
}

// === HAMBURGER MENU ===
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

// Close menu on outside click
document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});
