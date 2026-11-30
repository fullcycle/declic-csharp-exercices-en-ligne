'use strict';
const PROJECTS = window.DEClic_PROJECTS || [];
const PROJECT_KEY = 'declic-csharp-projets-v1';
function emptyProjectStore() { return {drafts:{}, inputs:{}, done:{}, steps:{}, stages:{}}; }
let storedProjects = {};
try { storedProjects = JSON.parse(localStorage.getItem(PROJECT_KEY) || '{}'); } catch {}
const projectState = {
  id: PROJECTS[0]?.id,
  personal: {...emptyProjectStore(), ...storedProjects},
  classroom: emptyProjectStore()
};
function projectActive() { return state.view === 'project'; }
function projectStore() { return state.mode === 'class' ? projectState.classroom : projectState.personal; }
function saveProjects() { try { localStorage.setItem(PROJECT_KEY, JSON.stringify(projectState.personal)); } catch {} }
function project() {
  const item = PROJECTS.find(p => p.id === projectState.id) || PROJECTS[0];
  const step = Math.max(0, Math.min(item.stages.length - 1, projectStore().stages[item.id] || 0));
  return {...item, stageIndex:step, hints:item.stages[step].hints};
}
function setProject(id) {
  if (state.busy || !PROJECTS.some(p => p.id === id)) return;
  if (!state.mode) state.mode = 'solo';
  projectState.id = id;
  state.view = 'project'; state.tab = 'learn'; state.hints = 0;
  state.output = null; state.testResults = null; state.rubric = {};
  render(); focusMain();
}
function setProjectStage(offset) {
  const p = project();
  projectStore().stages[p.id] = Math.max(0, Math.min(p.stages.length - 1, p.stageIndex + offset));
  state.hints = 0; saveProjects(); renderExercise(); focusWorkspace();
}
function projectArt(theme) {
  if (theme === 'restaurant') return '<svg viewBox="0 0 320 180" role="img" aria-label="Une borne relie les choix du menu à une addition"><rect x="12" y="20" width="140" height="134" rx="14" fill="#22263b"/><path d="M32 52h98M32 78h98M32 104h98" stroke="#ffe16b" stroke-width="9"/><circle cx="132" cy="136" r="6" fill="#80e3ca"/><path d="M166 86h29m-9-9 10 9-10 9" fill="none" stroke="#3155d9" stroke-width="4"/><path d="M213 20h90v137l-9-5-9 5-9-5-9 5-9-5-9 5-9-5-9 5-9-5-9 5z" fill="#fff" stroke="#22263b" stroke-width="3"/><path d="M227 46h60M227 65h60M227 84h39M227 111h60" stroke="#147868" stroke-width="5"/><text x="230" y="137" font-family="Segoe UI, sans-serif" font-weight="700" font-size="18" fill="#22263b">Total €</text></svg>';
  return '<svg viewBox="0 0 320 180" role="img" aria-label="Des livres reliés aux états disponible, réservé et emprunté"><path d="M18 147h284M18 73h284" stroke="#22263b" stroke-width="8"/><rect x="29" y="22" width="32" height="47" rx="4" fill="#ffe16b"/><rect x="67" y="15" width="39" height="54" rx="4" fill="#3155d9"/><rect x="112" y="28" width="27" height="41" rx="4" fill="#e5664d"/><rect x="157" y="16" width="34" height="53" rx="4" fill="#147868" transform="rotate(-13 174 69)"/><circle cx="53" cy="112" r="20" fill="#e6f6ef" stroke="#147868" stroke-width="3"/><path d="m43 112 7 7 14-16" fill="none" stroke="#147868" stroke-width="4"/><rect x="114" y="92" width="83" height="38" rx="8" fill="#ffe16b"/><text x="155" y="116" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="13" fill="#22263b">Réservé</text><path d="M219 95h59v36h-59z" fill="#e4eaff" stroke="#3155d9" stroke-width="3"/><path d="m230 113 12 8 23-20" fill="none" stroke="#3155d9" stroke-width="4"/></svg>';
}
function projectCards() {
  return PROJECTS.map(p => '<article class="project-card">'+projectArt(p.theme)+'<div><p class="small muted">Après le chapitre '+Number(p.after.slice(1))+'</p><h2>'+esc(p.title)+'</h2><p>'+esc(p.subtitle)+'</p><button class="primary" data-project="'+p.id+'">Ouvrir le projet</button></div></article>').join('');
}
function projectInvitationMarkup(exercise) {
  const p = PROJECTS.find(p => p.after === exercise.world && exercise.position === exercise.count);
  return p ? '<section class="chapter-project"><h2>Réunir ce que tu viens d’apprendre</h2><p>'+esc(p.subtitle)+'</p><button class="primary" data-project="'+p.id+'">Construire '+esc(p.title)+'</button><p class="small muted">Un projet accompagné, séparé des exercices du chapitre. Tu peux revenir ici sans perdre ton travail.</p></section>' : '';
}
function renderProjects() {
  $('#main').innerHTML = '<section class="projects-hub"><h1>Deux projets à construire</h1><p>Tu réunis plusieurs notions dans une application qui sert vraiment. Les 500 exercices restent dans leurs chapitres ; ces projets ont leurs propres brouillons.</p><div class="project-cards">'+projectCards()+'</div><p class="small muted">Tu peux les ouvrir librement. Les chapitres conseillés indiquent ce qu’il vaut mieux avoir appris avant de commencer.</p></section>';
}
function renderProjectSidebar() {
  const p = project();
  $('#sidebar').innerHTML = '<h2 class="project-side-title">Projets accompagnés</h2>'+PROJECTS.map(item => '<button class="exercise-button '+(item.id===p.id?'active':'')+'" data-project="'+item.id+'"><span class="n" aria-hidden="true">'+(item.theme==='restaurant'?'€':'L')+'</span><span>'+esc(item.title)+'<small>Après le chapitre '+Number(item.after.slice(1))+'</small></span></button>').join('')+'<div class="side-progress"><strong>Avant de commencer</strong><p>'+p.prerequisites.map(id=>'<button class="chapter-chip" data-project-chapter="'+id+'">'+Number(id.slice(1))+'. '+esc(DATA.worlds.find(w=>w.id===id)?.title||id)+'</button>').join('')+'</p><p>Ces boutons ouvrent le chapitre, sans effacer ton projet.</p></div><button data-action="projects" style="margin-top:1rem">Les deux projets</button><button data-action="back-exercises" style="margin-top:.5rem">Revenir aux 500 exercices</button>';
}
function projectStepMarkup() {
  const p = project(), stage = p.stages[p.stageIndex];
  return '<section class="project-step" id="work-entry"><div class="project-step-head"><span class="stage-number">'+(p.stageIndex+1)+'</span><div><p class="small muted">Étape '+(p.stageIndex+1)+' sur '+p.stages.length+'</p><h2>'+esc(stage.title)+'</h2></div></div><p id="work-instruction">'+md(stage.task)+'</p><p class="project-location"><strong>Où écrire :</strong> '+md(stage.where)+'</p><details><summary>Voir le résultat à vérifier</summary><p><strong>À vérifier :</strong> '+md(stage.result)+'</p></details><p class="small muted">Garde le code des étapes précédentes. Les tests automatiques portent sur le projet complet ; chaque étape se vérifie d’abord avec l’essai proposé.</p></section>';
}
function renderProject() {
  const p = project();
  $('#main').innerHTML = (state.mode==='class'?'<div class="class-banner">Mode classe : les essais de projection sont séparés des brouillons personnels.</div>':'')+'<div class="project-heading"><div><span class="tag">Projet après le chapitre '+Number(p.after.slice(1))+'</span><h1>'+esc(p.title)+'</h1><p>'+md(p.story)+'</p></div>'+projectArt(p.theme)+'</div><nav class="tabs" aria-label="Étapes du projet">'+[['learn','Le projet et ses étapes'],['work','À toi de coder'],['solution','La correction expliquée']].map(([id,label])=>'<button class="'+(state.tab===id?'active':'')+'" data-tab="'+id+'">'+label+'</button>').join('')+'</nav><div id="exercise-content"></div><div id="hint-box"></div><div class="row"><button data-action="hint" '+(state.hints>=p.hints.length?'disabled':'')+'>Indice '+Math.min(state.hints+1,p.hints.length)+' / '+p.hints.length+'</button><span class="small muted">Indices de l’étape '+(p.stageIndex+1)+'</span></div><div class="next-bar"><button data-action="project-prev" '+(p.stageIndex===0?'disabled':'')+'>Étape précédente</button><span class="small muted">'+(p.stageIndex+1)+' / '+p.stages.length+'</span><button class="primary" data-action="project-next" '+(p.stageIndex===p.stages.length-1?'disabled':'')+'>Étape suivante</button></div><p class="chapter-note">Changer d’étape ne remplace pas ton code. '+(state.mode==='class'?'Les essais de cette séance ne sont pas conservés à la fermeture.':'Ton brouillon reste sur cet appareil, séparé des exercices.')+'</p>';
  if (state.tab==='learn') renderProjectLearn(); else if (state.tab==='work') renderWork(); else renderSolution();
  renderHints();
}
function renderProjectLearn() {
  const p = project();
  $('#exercise-content').innerHTML = '<div class="goal"><strong>L’application à obtenir</strong><p>'+md(p.goal)+'</p></div><div class="content-grid"><section class="panel"><h2>Avant de commencer</h2>'+p.notions.map(n=>'<div class="notion"><h3>'+esc(n.title)+'</h3><p>'+md(n.text)+'</p>'+(n.code?codeBox(n.code):'')+'</div>').join('')+'<p class="small muted">Chapitres conseillés : '+p.prerequisites.map(id=>Number(id.slice(1))).join(', ')+'.</p></section><section class="panel"><h2>Tu vas construire…</h2><ol class="steps">'+p.stages.map((stage,i)=>'<li class="step"><span>'+(i+1)+'</span><div><h3>'+esc(stage.title)+'</h3><p>'+md(stage.where)+'</p></div></li>').join('')+'</ol><div class="modal-actions"><button class="primary" data-tab="work">Commencer avec l’étape '+(p.stageIndex+1)+'</button></div></section></div>'+expectedMarkup(p)+'<div class="pitfall"><h3>Les pièges à éviter</h3><ul>'+p.pitfalls.map(t=>'<li>'+md(t)+'</li>').join('')+'</ul></div>';
}
