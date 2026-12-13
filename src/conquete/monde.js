// Remplace monde.js de web_engine : les couleurs et l'allure des armées des royaumes de la démonstration.
export const ROYAUMES = ['#2f5fa8', '#c0392b', '#e08a2c', '#3f8f5a'];
export const couleurDe = id => ROYAUMES[id] || '#888';
export const palier = { n: 0 };
export const palierRoyaume = () => palier.n;
export const posArmee = () => null;
/** Les bâtiments posés : id → { mesh (un repère : position, rotation, échelle 0,1), rel (relevés de maillageBatiment) }. Rempli par Anciens.js. */
export const batis = new Map();
export const batiPose = id => batis.get(id);
export const estArrete = () => false;
export const animerPose = () => {};
export const oublierPose = () => {};
