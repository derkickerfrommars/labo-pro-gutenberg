/* Labo Pro Gutenberg : carte à partager (image 1080 × 1350) et envoi.
   La carte ne contient que la question posée : ni pseudo, ni score nominatif, ni établissement. Rien n'est envoyé à un serveur. */

function lignes(ctx, texte, largeur) {
  const res = [];
  let ligne = '';
  for (const mot of texte.split(' ')) {
    const essai = ligne ? ligne + ' ' + mot : mot;
    if (ligne && ctx.measureText(essai).width > largeur) { res.push(ligne); ligne = mot; } else ligne = essai;
  }
  return [...res, ligne];
}

/** Dessine la carte dans un canvas. dessin : SVG en texte ; couleurs : { nuit, accent, creme }. */
export async function dessinerCarte({ dessin, haut, gros, bas, couleurs }) {
  await Promise.all([document.fonts.load('900 80px Archivo'), document.fonts.load('700 40px "Atkinson Hyperlegible"')]);
  const toile = document.createElement('canvas');
  toile.width = 1080; toile.height = 1350;
  const x = toile.getContext('2d'), image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(dessin.replace('<svg ', '<svg width="1080" height="1350" '));
  await image.decode();
  x.drawImage(image, 0, 0, 1080, 1350);
  const voile = x.createLinearGradient(0, 600, 0, 1010);
  voile.addColorStop(0, couleurs.nuit + '00'); voile.addColorStop(1, couleurs.nuit);
  x.fillStyle = voile; x.fillRect(0, 600, 1080, 750);
  x.font = '900 82px Archivo';
  const l = lignes(x, gros, 940), y = 1180 - (l.length - 1) * 86;
  x.fillStyle = couleurs.creme; l.forEach((t, i) => x.fillText(t, 70, y + i * 86));
  x.fillStyle = couleurs.accent;
  x.font = '800 40px Archivo'; x.fillText(haut, 70, y - 110);
  x.font = '700 50px "Atkinson Hyperlegible"'; x.fillText(bas, 70, 1270);
  return toile;
}

/** Ouvre le partage du téléphone ; sinon copie le message. Renvoie la phrase à afficher ('' si l'élève a annulé). */
export async function partagerCarte(toile, texte) {
  const blob = toile && await new Promise(r => toile.toBlob(r, 'image/png'));
  if (blob) {
    const fichier = new File([blob], 'la-releve.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [fichier] })) {
      try { await navigator.share({ files: [fichier], text: texte }); return 'Partagé.'; } catch (e) { if (e.name === 'AbortError') return ''; }
    }
  }
  try { await navigator.clipboard.writeText(texte); return 'Message copié. Pour garder l’image, appuie longtemps dessus (ou clic droit).'; }
  catch (e) { return 'Appuie longtemps sur l’image (ou clic droit) pour l’enregistrer et l’envoyer.'; }
}
