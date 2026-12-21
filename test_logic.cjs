/* Spúšťanie: node test_logic.cjs. Testuje aplikačnú logiku s minimálnym DOM modelom,
   nie skutočný vzhľad v prehliadači. */
const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=__dirname,banks=['01_video_standardy.json','02_frame_rate.json','03_aspect_ratio.json','04_kompresia.json','05_formaty_kontajnery.json','06_farebne_modely.json','07_sdr_hdr.json','08_scenar.json','09_filmove_zabery.json','10_techniky_strihu.json','11_filmova_montaz.json','12_kamery.json'].map(f=>JSON.parse(fs.readFileSync(path.join(root,'data',f)))),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'app.js'),'utf8'),data=fs.readFileSync(path.join(root,'data/topics.js'),'utf8');
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this._text='';this.className='';this.hidden=false;this.disabled=false;this.attrs={};this.dataset={};this.style={setProperty:(name,val)=>{this.style[name]=val}};this.classList={contains:name=>this.className.split(/\s+/).includes(name),add:name=>{if(!this.classList.contains(name))this.className=(this.className+' '+name).trim()},toggle:(name,force)=>{if(force??!this.classList.contains(name))this.classList.add(name);else this.className=this.className.split(/\s+/).filter(x=>x!==name).join(' ')}}}
 append(...nodes){for(const n of nodes){if(n.tagName==='#fragment')this.children.push(...n.children);else this.children.push(typeof n==='string'?new TextNode(n):n)}}
 replaceChildren(...n){this.children=[];this._text='';this.append(...n)} get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}set textContent(v){this._text=String(v);this.children=[]}get firstElementChild(){return this.children[0]}get lastElementChild(){return this.children.at(-1)}setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]}addEventListener(k,f){this['on'+k]=f}focus(){}createTHead(){const x=new Element('thead');this.append(x);return x}createTBody(){const x=new Element('tbody');this.append(x);return x}insertRow(){const x=new Element('tr');this.append(x);return x}}
class TextNode extends Element{constructor(t){super('#text');this.textContent=t}}
const memory={};
function sandbox(search='?tema=01'){
 const elements={};for(const m of html.matchAll(/<([a-z0-9]+)[^>]*\sid="([^"]+)"/g)){elements[m[2]]=new Element(m[1]);elements[m[2]].id=m[2]}
 elements.quizProgress.append(new Element());const doc={getElementById:id=>elements[id],createElement:t=>new Element(t),createElementNS:(ns,t)=>new Element(t),createDocumentFragment:()=>new Element('#fragment'),createTextNode:t=>new TextNode(t),documentElement:new Element('html')};
 const c={document:doc,window:{scrollTo(){}},location:{search},URLSearchParams,localStorage:{getItem:k=>memory[k]??null,setItem:(k,v)=>memory[k]=v},confirm:()=>true,matchMedia:()=>({matches:false}),console,Math};
 vm.createContext(c);vm.runInContext(data,c);vm.runInContext(js,c);return {elements,c}
}
function checkRun(env,bank,id,wrongFirst=false){const e=env.elements;let mode=e.modeCards.children.find(x=>x.dataset.mode===id);assert(mode);mode.onclick();const count=bank.questions.filter(q=>q.category===id).length;for(let i=0;i<count;i++){const q=bank.questions.find(q=>q.question===e.question.textContent);assert(q&&q.category===id);if(q.visual==='pixel-shapes'){assert.equal(e.support.children[0].getAttribute('aria-label'),q.alt);assert.equal(e.support.children[0].children[0].children.length,3)}if(q.visual==='chroma-420'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);const diagram=fig.children[0];assert.deepEqual([diagram.children[1].children.length,diagram.children[3].children.length,diagram.children[5].children.length],[8,2,2]);}if(q.visual==='shot-framing'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);const grid=fig.children[0];assert.deepEqual(grid.children.map(x=>x.children[1].textContent),['A','B','C','D']);assert(grid.children.every(x=>x.children[0].children[0].children.length===9))}if(q.visual==='shot-axis'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);assert.deepEqual(fig.children[0].children.slice(2).map(x=>x.textContent),['X','Y','A','B','C','D','K'])}if(q.visual==='edit-split'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);const examples=fig.children[0].children;assert.deepEqual(examples.map(x=>x.children[0].textContent),['Príklad I','Príklad II']);assert.deepEqual(examples.map(x=>[x.children[4].className,x.children[6].className]),[['edit-track cut-6','edit-track cut-4'],['edit-track cut-4','edit-track cut-6']]);for(const x of examples){assert.deepEqual(x.children[2].children.map(y=>y.textContent),['0 s','4 s','6 s','10 s']);for(const track of [x.children[4],x.children[6]])assert.deepEqual(track.children.map(y=>y.textContent),['A','B'])}}if(q.visual==='kuleshov-context'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);const examples=fig.children[0].children;assert.deepEqual(examples.map(x=>x.children[0].textContent),['Sekvencia I','Sekvencia II']);assert.deepEqual(examples.map(x=>x.children[1].children[1].textContent),['Totožný neutrálny detail','Totožný neutrálny detail']);assert.deepEqual(examples.map(x=>x.children[3].children[1].textContent),['Narodeninová torta','Rozbitý telefón']);assert.deepEqual(examples.map(x=>x.children[3].children[0].className),['ku-frame ku-context-cake','ku-frame ku-context-phone']);const parts=examples.map(x=>x.children[1].children[0].children[0].children.map(y=>y.className));assert.deepEqual(parts[0],parts[1]);assert.equal(parts[0].length,4)}if(q.visual==='bayer-mosaic'){const fig=e.support.children[0];assert.equal(fig.getAttribute('aria-label'),q.alt);const cells=fig.children[0].children;assert.deepEqual(cells.map(x=>x.textContent),['R','G','R','G','G','B','G','B','R','G','R','G','G','B','G','B']);assert.deepEqual(['G','R','B'].map(c=>cells.filter(x=>x.textContent===c).length),[8,4,4]);assert(cells.every(x=>x.className==='bayer-cell bayer-'+x.textContent.toLowerCase()))}if(q.support){assert(e.support.children.some(x=>x.tagName==='table'))}let chosen=wrongFirst&&i===0?(q.correct+1)%4:q.correct;const answer=e.answers.children.find(x=>x.children[1].textContent===q.answers[chosen]);assert(answer);answer.onclick();assert.equal(e.answers.children.filter(x=>x.classList.contains('good')).length,1);assert.equal(e.answers.children.filter(x=>x.classList.contains('bad')).length,wrongFirst&&i===0?1:0);assert(e.feedback.textContent.includes(q.explanation));assert(!e.next.hidden);e.next.onclick()}assert(!e.result.hidden);assert.equal(e.resultCount.textContent,(count-(wrongFirst?1:0))+' / '+count+' správne');return count}
const portal=sandbox('');
assert(!portal.elements.portal.hidden);
assert.equal(portal.elements.topicCards.children.length,12);
assert.deepEqual(portal.elements.topicCards.children.map(a=>a.getAttribute('href')),['?tema=01','?tema=02','?tema=03','?tema=04','?tema=05','?tema=06','?tema=07','?tema=08','?tema=09','?tema=10','?tema=11','?tema=12']);
assert(portal.elements.topicCards.children[0].textContent.includes(banks[0].title));
assert(portal.elements.topicCards.children[1].textContent.includes(banks[1].title));
assert(portal.elements.topicCards.children[2].textContent.includes(banks[2].title));
assert(portal.elements.topicCards.children[3].textContent.includes(banks[3].title));
assert(portal.elements.topicCards.children[4].textContent.includes(banks[4].title));
assert(portal.elements.topicCards.children[5].textContent.includes(banks[5].title));
assert(portal.elements.topicCards.children[6].textContent.includes(banks[6].title));
assert(portal.elements.topicCards.children[7].textContent.includes(banks[7].title));
assert(portal.elements.topicCards.children[8].textContent.includes(banks[8].title));
assert(portal.elements.topicCards.children[9].textContent.includes(banks[9].title));
assert(portal.elements.topicCards.children[10].textContent.includes(banks[10].title));
assert(portal.elements.topicCards.children[11].textContent.includes(banks[11].title));
let count=0;
for(const bank of banks){
 const search='?tema='+bank.id;
 let env=sandbox(search),e=env.elements;
 assert(!e.dashboard.hidden);assert(e.portal.hidden);
 assert(e.topicTitle.textContent.includes(bank.title));assert.equal(e.modeCards.children.length,3);assert.equal(e.overallCount.textContent,'0 / 29');
 count+=checkRun(env,bank,'quiz',true);
 e.repeatWrong.onclick();assert(e.counter.textContent.endsWith('1 z 1'));
 const q=bank.questions.find(q=>q.question===e.question.textContent);
 e.answers.children.find(x=>x.children[1].textContent===q.answers[q.correct]).onclick();
 e.next.onclick();assert.equal(e.resultCount.textContent,'1 / 1 správne');
 e.resultBack.onclick();count+=checkRun(env,bank,'practice');
 e.resultBack.onclick();count+=checkRun(env,bank,'master');
 assert(!e.resultAchievement.hidden);e.resultBack.onclick();assert.equal(e.overallCount.textContent,'29 / 29');assert(e.masterBadge.classList.contains('earned'));
 env=sandbox(search);e=env.elements;
 assert.equal(e.overallCount.textContent,'29 / 29');assert(e.masterBadge.classList.contains('earned'));
 e.theme.onclick();assert(['dark','light'].includes(env.c.document.documentElement.dataset.theme));
 e.modeCards.children[0].onclick();e.exitQuiz.onclick();assert(!e.dashboard.hidden);
 e.homeButton.onclick();assert.equal(env.c.location.href,'?');
}
assert.equal(sandbox('?tema=01').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=02').elements.overallCount.textContent,'29 / 29');
let env=sandbox('?tema=01');env.elements.resetProgress.onclick();assert.equal(env.elements.overallCount.textContent,'0 / 29');assert(!env.elements.masterBadge.classList.contains('earned'));
assert.equal(sandbox('?tema=02').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=03').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=04').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=05').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=06').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=07').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=08').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=09').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=10').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=11').elements.overallCount.textContent,'29 / 29');
assert.equal(sandbox('?tema=12').elements.overallCount.textContent,'29 / 29');
assert(!sandbox('?tema=13').elements.unavailable.hidden);
assert(!sandbox('?tema=99').elements.unavailable.hidden);
assert(!sandbox('?tema=').elements.portal.hidden);
const vmData={window:{}};vm.createContext(vmData);vm.runInContext(data,vmData);
assert.equal(JSON.stringify(vmData.window.SSK_TOPICS),JSON.stringify(banks));
console.log('PASS:',count,'questions across 12 chapters; portal links, direct QR routes, data integrity, shuffled answers, feedback, retry, scoring, MASTER, independent stored progress, theme, exit, reset, invalid routes.');

// Finálny audit: každá zo štyroch možností každej otázky, rotované poradie.
let auditCount=0;
const normalized=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const prompts=new Set();
for(const bank of banks){
 const env=sandbox('?tema='+bank.id),e=env.elements;
 for(const q of bank.questions){
  assert(q.source?.trim(),q.id+' nemá zdroj');
  assert(!prompts.has(normalized(q.question)),q.id+' opakovaná otázka');
  prompts.add(normalized(q.question));
  assert.equal(new Set(q.answers.map(normalized)).size,4,q.id);
  for(let rotation=0;rotation<4;rotation++) for(let j=0;j<4;j++){
   env.c.auditQ=q;
   vm.runInContext('launch(auditQ.category,[auditQ],false)',env.c);
   const opts=q.answers.map((text,i)=>({text,i}));
   env.c.auditOpts=opts.slice(rotation).concat(opts.slice(0,rotation));
   vm.runInContext('session[0].opts=auditOpts;renderQuestion()',env.c);
   assert.equal(e.questionRef.textContent,q.id.split('-').at(-1));
   assert.equal(e.question.textContent,q.question);
   if(q.visual) assert.equal(e.support.children[0].getAttribute('aria-label'),q.alt,q.id);
   if(q.support) assert(e.support.children.some(x=>x.tagName==='table'));
   const choice=e.answers.children.find(x=>x.children[1].textContent===q.answers[j]);assert(choice,q.id);
   choice.onclick();
   const good=e.answers.children.filter(x=>x.classList.contains('good'));
   assert.equal(good.length,1,q.id);
   assert.equal(good[0].children[1].textContent,q.answers[q.correct],q.id);
   assert.equal(e.answers.children.filter(x=>x.classList.contains('bad')).length,j===q.correct?0:1,q.id);
   assert(e.answers.children.every(x=>x.disabled),q.id);
   assert(e.feedback.textContent.includes(q.explanation),q.id);
   if(j!==q.correct)assert(e.feedback.textContent.includes('Správna odpoveď: '+q.answers[q.correct]),q.id);
   choice.onclick(); // dvojité kliknutie nesmie pridať druhý výsledok
   e.next.onclick();
   assert.equal(e.resultCount.textContent,(j===q.correct?'1':'0')+' / 1 správne',q.id);
   assert.equal(e.repeatWrong.disabled,j===q.correct,q.id);
   auditCount++;
  }
 }
}
assert.equal(auditCount,5568);
console.log('PASS:',auditCount,'answer paths; all correct positions, correct/incorrect feedback, score, retry state, double-click guard, sources, neutral reference, visual alternatives, unique prompts and options.');
