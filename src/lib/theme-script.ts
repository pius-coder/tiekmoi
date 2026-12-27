/** Applique le thème choisi avant le premier rendu, pour éviter un éclair du mauvais thème. */
export const themeScript = `try{var t=localStorage.getItem("tiekmoi:theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
