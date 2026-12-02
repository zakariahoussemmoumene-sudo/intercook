// Source viewer: loads the three files of the site and shows them together
var SOURCE = 'Chargement…';
Promise.all(['index.html','style.css','script.js'].map(function(f){
  return fetch(f).then(function(r){return r.text()}).then(function(t){return '/* ===== '+f+' ===== */\n'+t});
})).then(function(a){
  SOURCE = a.join('\n\n');
  document.getElementById('code').textContent = SOURCE;
}).catch(function(){
  SOURCE = 'Ouvrez les fichiers index.html, style.css et script.js dans un éditeur de code.\n(Le viewer nécessite un serveur local ou un hébergement : il ne peut pas lire les fichiers en ouverture directe.)';
  document.getElementById('code').textContent = SOURCE;
});

var cultures = [
  ["Italienne","Pâtes, antipasti et dolci"],["Japonaise","Ramen, umami et précision"],["Mexicaine","Tacos, épices et street food"],
  ["Indienne","Currys, épices et naan"],["Marocaine","Tajines, couscous et épices"],["Thaïlandaise","Wok, équilibre et fraîcheur"],
  ["Libanaise","Mezze, tahini et herbes"],["Française","Terroir, sauces et pâtisserie"],["Grecque","Moussaka, mezze et feta"],
  ["Espagnole","Tapas, paella et safran"],["Turque","Grillades, mezze et baklava"],["Chinoise","Wok, vapeur et dim sum"]
];
var recipes = [
  {t:"Nouilles sautées au wok",c:"Chinoise",e:"🍜",d:"Des nouilles chinoises sautées au wok avec légumes croquants et sauce soja, façon chow mein."},
  {t:"Riz cantonais",c:"Chinoise",e:"🍚",d:"Le riz sauté cantonais aux œufs, petits pois, jambon et oignons verts, prêt en un clin d’œil."},
  {t:"Baklava",c:"Turque",e:"🥮",d:"La pâtisserie turque feuilletée aux noix et pistaches, nappée d’un sirop au miel."}
];
var lessons = [
  {t:"Réussir une pâte levée",l:"Avancé · 25 min",e:"🍞",d:"Levure, pétrissage et patience : trois conditions pour une pâte levée aérée."},
  {t:"Mariner viandes et légumes",l:"Débutant · 10 min",e:"🥩",d:"Une bonne marinade attendrit, parfume et colore : les bons équilibres acide, gras et aromatique."},
  {t:"Préparer un roux et lier une sauce",l:"Intermédiaire · 15 min",e:"🥣",d:"Parties égales de beurre et de farine, cuites juste ce qu’il faut."}
];
var articles = [
  {t:"Le pain, mémoire des peuples",e:"🥖",d:"Du levain paysan à la baguette, le pain est mémoire et identité partagée."},
  {t:"Café et thé : rituels du monde",e:"☕",d:"Un voyage à travers les rituels du café et du thé, du Maghreb à l’Éthiopie en passant par le Japon."},
  {t:"Les marchés de nuit en Asie",e:"🏮",d:"Bangkok, Taipei, Hanoï : des lieux de vie où la cuisine se goûte dans la rue."}
];
var current = null;

function card(o, tag){
  return '<article class="card"><div class="pic">'+o.e+'</div><div class="body"><div class="tag">'+tag+'</div><h3>'+o.t+'</h3><p>'+o.d+'</p></div></article>';
}
function render(){
  var list = recipes.filter(function(r){return !current || r.c===current});
  document.getElementById('recipes').innerHTML = list.length
    ? list.map(function(r){return card(r,r.c)}).join('')
    : '<p class="sub">Pas encore de recette pour cette culture — bientôt !</p>';
  document.getElementById('chips').innerHTML = cultures.map(function(c){
    return '<button class="chip'+(current===c[0]?' on':'')+'" data-c="'+c[0]+'">'+c[0]+'<small>'+c[1]+'</small></button>';
  }).join('');
}
document.getElementById('chips').addEventListener('click', function(e){
  var b = e.target.closest('.chip'); if(!b) return;
  current = current===b.dataset.c ? null : b.dataset.c; render();
  document.getElementById('recettes').scrollIntoView();
});
document.getElementById('lessons').innerHTML = lessons.map(function(l){return card(l,l.l)}).join('');
document.getElementById('articlesGrid').innerHTML = articles.map(function(a){return card(a,'Culture')}).join('');
render();

document.getElementById('sub').onclick = function(){
  var v = document.getElementById('mail').value.trim();
  document.getElementById('msg').textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Merci ! Vous recevrez une recette chaque semaine.' : 'Merci de saisir un email valide.';
};

var src = document.getElementById('src');
document.getElementById('code').textContent = SOURCE;
document.getElementById('fab').onclick = function(){ src.classList.add('open'); };
document.getElementById('close').onclick = function(){ src.classList.remove('open'); };
document.getElementById('copy').onclick = function(){
  var b = this;
  try { navigator.clipboard.writeText(SOURCE).then(function(){ b.textContent='Copié ✓'; setTimeout(function(){b.textContent='Copier'},1500); }, function(){ b.textContent='Copie impossible'; }); }
  catch(e){ b.textContent='Copie impossible'; }
};
