'use strict';
/**
 * Coloration syntaxique des blocs de code avec Prism, exécutée dans la fenêtre
 * hôte (le HTML coloré est ensuite envoyé à l'aperçu). Les grammaires sont
 * générées au build (`scripts/build.mjs`, dans l'ordre des dépendances).
 */
require('./prism-pre.js');
const Prism = require('prismjs');
globalThis.Prism = Prism;

let grammarsLoaded = false;

/**
 * Charge les grammaires au premier bloc de code seulement : les exécuter toutes ralentit l'ouverture
 * d'une fenêtre. Elles restent chargées ensemble, car certaines en modifient d'autres.
 */
function loadGrammars() {
  if (grammarsLoaded) return;
  grammarsLoaded = true;
  require('../../dist/gen/prism-languages.js');
}

function highlight(code, lang) {
  loadGrammars();
  const grammar = Prism.languages[lang];
  if (!grammar) return null;
  return Prism.highlight(code, grammar, lang);
}

module.exports = { highlight };
