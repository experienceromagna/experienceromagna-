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
      it: 'Experience Romagna – Esperienze Gratuite nelle Colline Romagnole, Cesena',
      en: 'Experience Romagna – Free Authentic Experiences in the Romagna Hills, Italy',
      de: 'Experience Romagna – Kostenlose Erlebnisse in den Hügeln der Romagna, Cesena, Italien',
      fr: 'Experience Romagna – Expériences Gratuites dans les Collines de Romagne, Italie',
    },
    percorsi: {
      it: 'Percorsi ed Esperienze Gratuite in Romagna – Trekking, Vigneto, Cucina | Experience Romagna',
      en: 'Free Trails & Activities in Romagna, near Cesena | Experience Romagna',
      de: 'Kostenlose Wege & Aktivitäten in der Romagna bei Cesena | Experience Romagna',
      fr: 'Parcours & Activités Gratuits en Romagne, près de Cesena | Experience Romagna',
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
      it: 'Trekking nei Calanchi delle Colline Cesenati – Percorsi Gratuiti | Experience Romagna',
      en: 'Trekking in the Badlands of the Cesena Hills, Romagna – Free Trails | Experience Romagna',
      de: 'Wandern in den Calanchi der Hügel bei Cesena – Kostenlose Wege | Experience Romagna',
      fr: 'Randonnée dans les Calanchi des Collines de Cesena – Parcours Gratuits | Experience Romagna',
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
      it: 'Orto Biologico nelle Colline Romagnole, Cesena | Experience Romagna',
      en: 'Organic Garden in the Romagna Hills, Cesena | Experience Romagna',
      de: 'Bio-Garten in den Hügeln der Romagna bei Cesena | Experience Romagna',
      fr: 'Jardin Biologique dans les Collines de Romagne, Cesena | Experience Romagna',
    },
    'team-building': {
      it: 'Team Building Aziendale in Romagna, Cesena – Gratuito | Experience Romagna',
      en: 'Corporate Team Building in Romagna, Cesena – Free | Experience Romagna',
      de: 'Firmen-Teambuilding in der Romagna, Cesena – Kostenlos | Experience Romagna',
      fr: 'Team Building d\'Entreprise en Romagne, Cesena – Gratuit | Experience Romagna',
    },
    'dove-siamo': {
      it: 'Dove Siamo e Come Arrivare – Colline Cesenati, Romagna | Experience Romagna',
      en: 'Where We Are and How to Get Here – Cesena Hills, Romagna | Experience Romagna',
      de: 'Wo Wir Sind und Anfahrt – Hügel bei Cesena, Romagna | Experience Romagna',
      fr: 'Où Nous Sommes et Comment Arriver – Collines de Cesena, Romagne | Experience Romagna',
    },
    privacy: {
      it: 'Privacy & Cookie Policy | Experience Romagna',
      en: 'Privacy & Cookie Policy | Experience Romagna',
      de: 'Datenschutz & Cookie-Richtlinie | Experience Romagna',
      fr: 'Politique de Confidentialité & Cookies | Experience Romagna',
    },
  },
  descriptions: {
    index: { it: 'Esperienze gratuite in Romagna, nelle prime colline di Cesena: trekking, vendemmia, cucina romagnola e orto biologico nella Valle del Sorsa. Progetto di Peace and Good People ODV, a due passi da Cesenatico.', en: 'Free authentic experiences in Romagna, in the first hills of Cesena: trekking, grape harvest, Romagna cooking and organic garden in the Sorsa Valley. A free project by Peace and Good People ODV, a stone\'s throw from Cesenatico.', de: 'Kostenlose, authentische Erlebnisse in der Romagna, in den ersten Hügeln bei Cesena: Wandern, Weinlese, Romagna-Küche und Bio-Garten im Sorsa-Tal. Ein kostenloses Projekt von Peace and Good People ODV, nur wenige Schritte von Cesenatico entfernt.', fr: 'Expériences gratuites en Romagne, dans les premières collines de Cesena : randonnée, vendange, cuisine romagnole et jardin biologique dans la Vallée du Sorsa. Un projet gratuit de Peace and Good People ODV, à deux pas de Cesenatico.' },
    percorsi: { it: 'Tutti i percorsi gratuiti nelle colline romagnole, vicino a Cesena: trekking 30min/1h/2h nei calanchi della Valle del Sorsa, vigneto Sangiovese, oliveto, cucina romagnola, orto bio, chiese di Tessello e LuogoRaro. Per tutte le età.', en: 'All the free trails in the Romagna hills near Cesena: 30min/1h/2h trekking in the badlands of the Sorsa Valley, Sangiovese vineyard, olive grove, Romagna cooking, organic garden, Tessello and LuogoRaro churches. For all ages.', de: 'Alle kostenlosen Wege in den Hügeln der Romagna bei Cesena: Wandern 30 Min./1 Std./2 Std. in den Calanchi des Sorsa-Tals, Sangiovese-Weinberg, Olivenhain, Romagna-Küche, Bio-Garten, Kirchen Tessello und LuogoRaro. Für alle Altersgruppen.', fr: 'Tous les parcours gratuits dans les collines de Romagne, près de Cesena : randonnée 30min/1h/2h dans les calanchi de la Vallée du Sorsa, vignoble Sangiovese, oliveraie, cuisine romagnole, jardin bio, églises de Tessello et LuogoRaro. Pour tous les âges.' },
    occasioni: { it: 'Giornate su misura nelle colline romagnole per ogni occasione: famiglia con bambini, coppia romantica, addio al celibato/nubilato, compleanno, team building aziendale, nella Valle del Sorsa vicino a Cesena. Tutto gratuito, di provvidenza.', en: 'Tailor-made days in the Romagna hills for every occasion: family with children, romantic couple, bachelor/bachelorette party, birthday, corporate team building, in the Sorsa Valley near Cesena. All free, by providence.', de: 'Maßgeschneiderte Tage in den Hügeln der Romagna für jeden Anlass: Familie mit Kindern, romantisches Paar, Junggesellenabschied, Geburtstag, Firmen-Teambuilding, im Sorsa-Tal bei Cesena. Alles kostenlos, aus Vorsehung.', fr: 'Journées sur mesure dans les collines de Romagne pour chaque occasion : famille avec enfants, couple romantique, enterrement de vie de garçon/jeune fille, anniversaire, team building d\'entreprise, dans la Vallée du Sorsa près de Cesena. Tout gratuit, par providence.' },
    missione: { it: 'Experience Romagna è un progetto gratuito di provvidenza di Peace and Good People ODV. Il ricavato sostiene la missione francescana a Juba, Sud Sudan, guidata da Frate Federico Gandolfi di Cesena.', en: 'Experience Romagna is a free providence project by Peace and Good People ODV. Proceeds support the Franciscan mission in Juba, South Sudan, led by Brother Federico Gandolfi from Cesena.', de: 'Experience Romagna ist ein kostenloses Vorsehungsprojekt von Peace and Good People ODV. Die Einnahmen unterstützen die franziskanische Mission in Juba, Südsudan, geleitet von Bruder Federico Gandolfi aus Cesena.', fr: 'Experience Romagna est un projet gratuit de providence de Peace and Good People ODV. Les recettes soutiennent la mission franciscaine à Juba, Soudan du Sud, guidée par Frère Federico Gandolfi de Cesena.' },
    trekking: { it: 'Tre percorsi di trekking gratuiti tra i calanchi delle colline cesenati, in Romagna: Passeggiata del Cuore 30 minuti, Calanchi e Chiesa di Tessello 1 ora, Grande Anello 2 ore, nella Valle del Sorsa. Per tutte le età.', en: 'Three free trekking trails through the badlands of the Cesena hills in Romagna: the 30-minute Heart Walk, the 1-hour Badlands and Tessello Church trail, the 2-hour Grand Loop, in the Sorsa Valley. For all ages.', de: 'Drei kostenlose Wanderwege durch die Calanchi der Hügel bei Cesena in der Romagna: Herzspaziergang 30 Minuten, Calanchi und Kirche Tessello 1 Stunde, Große Runde 2 Stunden, im Sorsa-Tal. Für alle Altersgruppen.', fr: 'Trois parcours de randonnée gratuits dans les calanchi des collines de Cesena, en Romagne : Promenade du Cœur 30 minutes, Calanchi et Église de Tessello 1 heure, Grande Boucle 2 heures, dans la Vallée du Sorsa. Pour tous les âges.' },
    vendemmia: { it: 'Visita guidata al vigneto Sangiovese nelle colline romagnole, vicino a Cesena: ciclo della vite, degustazione del vino di casa e, in estate e autunno, vendemmia con le tue mani nella Valle del Sorsa. Esperienza gratuita.', en: 'Guided visit to the Sangiovese vineyard in the Romagna hills near Cesena: the vine cycle, tasting of house wine and, in summer and autumn, grape harvest with your own hands in the Sorsa Valley. Free experience.', de: 'Geführte Besichtigung des Sangiovese-Weinbergs in den Hügeln der Romagna bei Cesena: Rebenkreislauf, Verkostung des Hausweins und im Sommer und Herbst Weinlese mit eigenen Händen im Sorsa-Tal. Kostenloses Erlebnis.', fr: 'Visite guidée du vignoble Sangiovese dans les collines de Romagne, près de Cesena : cycle de la vigne, dégustation du vin maison et, en été et automne, vendange avec vos propres mains dans la Vallée du Sorsa. Expérience gratuite.' },
    cucina: { it: 'Impara la cucina romagnola nelle colline di Cesena: sfoglia tirata a mano, tagliatelle, cappelletti, passatelli, piadina e crescioni, con le uova raccolte dal pollaio, nella Valle del Sorsa. Esperienza gratuita.', en: 'Learn Romagna cooking in the Cesena hills: hand-rolled sfoglia, tagliatelle, cappelletti, passatelli, piadina and crescioni, with eggs collected from the henhouse, in the Sorsa Valley. Free experience.', de: 'Lernen Sie die Romagna-Küche in den Hügeln bei Cesena: handgerollte Sfoglia, Tagliatelle, Cappelletti, Passatelli, Piadina und Crescioni, mit Eiern aus dem Hühnerstall, im Sorsa-Tal. Kostenloses Erlebnis.', fr: 'Apprenez la cuisine romagnole dans les collines de Cesena : sfoglia tirée à la main, tagliatelle, cappelletti, passatelli, piadina et crescioni, avec les œufs ramassés au poulailler, dans la Vallée du Sorsa. Expérience gratuite.' },
    'pasta-lab': { it: 'Pasta Lab: il laboratorio per imparare a fare cappelletti, passatelli, tagliatelle, piadina e crescioni, la vera cucina romagnola. Nelle colline cesenati, nella Valle del Sorsa, vicino a Cesena e alla Riviera.', en: 'Pasta Lab: the workshop to learn how to make cappelletti, passatelli, tagliatelle, piadina and crescioni, true Romagna cooking. In the Cesena hills, in the Sorsa Valley, near Cesena and the Riviera.', de: 'Pasta Lab: die Werkstatt, um Cappelletti, Passatelli, Tagliatelle, Piadina und Crescioni zu machen, die echte Romagna-Küche. In den Hügeln bei Cesena, im Sorsa-Tal, nahe Cesena und der Riviera.', fr: 'Pasta Lab : l\'atelier pour apprendre à faire cappelletti, passatelli, tagliatelle, piadina et crescioni, la vraie cuisine romagnole. Dans les collines de Cesena, dans la Vallée du Sorsa, près de Cesena et de la Riviera.' },
    orto: { it: 'Semina, cura e raccolta nell\'orto biologico nelle colline cesenati: pomodori, zucchine, lattuga e cetrioli nella Valle del Sorsa, e torni a casa con le verdure raccolte da te. Esperienza gratuita.', en: 'Sowing, caring and harvesting in the organic garden in the Cesena hills: tomatoes, zucchini, lettuce and cucumbers in the Sorsa Valley, and you go home with the vegetables you picked. Free experience.', de: 'Säen, Pflegen und Ernten im Bio-Garten in den Hügeln bei Cesena: Tomaten, Zucchini, Salat und Gurken im Sorsa-Tal, und Sie gehen mit dem selbst geernteten Gemüse nach Hause. Kostenloses Erlebnis.', fr: 'Semis, entretien et récolte dans le jardin biologique dans les collines de Cesena : tomates, courgettes, laitue et concombres dans la Vallée du Sorsa, et vous repartez avec les légumes que vous avez récoltés. Expérience gratuite.' },
    'team-building': { it: 'Team building aziendale nelle colline romagnole, vicino a Cesena: cucinare insieme, camminare tra i calanchi della Valle del Sorsa e condividere la tavola. Giornata su misura e gratuita, il ricavato sostiene la missione a Juba.', en: 'Corporate team building in the Romagna hills near Cesena: cooking together, walking through the badlands of the Sorsa Valley and sharing the table. A tailor-made, free day; proceeds support the mission in Juba.', de: 'Firmen-Teambuilding in den Hügeln der Romagna bei Cesena: gemeinsam kochen, durch die Calanchi des Sorsa-Tals wandern und den Tisch teilen. Ein maßgeschneiderter, kostenloser Tag; die Einnahmen unterstützen die Mission in Juba.', fr: 'Team building d\'entreprise dans les collines de Romagne, près de Cesena : cuisiner ensemble, marcher dans les calanchi de la Vallée du Sorsa et partager la table. Une journée sur mesure et gratuite ; les recettes soutiennent la mission à Juba.' },
    'dove-siamo': { it: 'Experience Romagna si trova nelle prime colline di Cesena, in Via Razzolo 583, 47522 Cesena (FC), nella Valle del Sorsa, a pochi chilometri dalla città e dalla Riviera di Cesenatico. Indirizzo, mappa e indicazioni per arrivare.', en: 'Experience Romagna is in the first hills of Cesena, at Via Razzolo 583, 47522 Cesena (FC), in the Sorsa Valley, a few kilometres from the city and the Cesenatico Riviera. Address, map and directions to get here.', de: 'Experience Romagna befindet sich in den ersten Hügeln bei Cesena, in der Via Razzolo 583, 47522 Cesena (FC), im Sorsa-Tal, wenige Kilometer von der Stadt und der Riviera von Cesenatico entfernt. Adresse, Karte und Anfahrt.', fr: 'Experience Romagna se trouve dans les premières collines de Cesena, Via Razzolo 583, 47522 Cesena (FC), dans la Vallée du Sorsa, à quelques kilomètres de la ville et de la Riviera de Cesenatico. Adresse, carte et itinéraire pour arriver.' }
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
