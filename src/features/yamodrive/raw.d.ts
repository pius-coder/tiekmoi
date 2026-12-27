/* Vite : le contenu d'un fichier HTML, en texte. */
declare module "*.html?raw" {
  const html: string;
  export default html;
}
