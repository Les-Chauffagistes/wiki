// Contournement d'un bug Mermaid : le paquet `d3` se déclare sans effets de
// bord ("sideEffects": false), donc le bundler élimine l'import de
// d3-transition, qui ajoute `.transition()` aux sélections d3. Le handler
// `mouseout` des nœuds de flowchart l'appelle pourtant : sans cet import,
// survoler un schéma lève « tooltipElem.transition is not a function ».
import 'd3-transition';
