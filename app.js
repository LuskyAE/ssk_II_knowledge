'use strict';
const $=id=>document.getElementById(id);
const screens=['loading','error','home','setup','quiz','result'];
const STORE='ssk-ii-knowledge-v1';
let topics=[], topic=null, bank=[], progress={}, storageAvailable=true, count=10, session=[], history=[], cursor=0, selected=null, sessionMode='practice', expectedTopic=null;
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
const show=name=>{screens.forEach(x=>$(x).classList.toggle('hidden',x!==name));window.scrollTo(0,0);};
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;};
function read(key,fallback){try{const v=localStorage.getItem(STORE+key);return v===null?fallback:JSON.parse(v);}catch{storageAvailable=false;return fallback;}}
function write(key,value){try{localStorage.setItem(STORE+key,JSON.stringify(value));}catch{storageAvailable=false;}}
function storeKey(){return ':topic:'+topic.id;}
function themeInit(){const saved=read(':theme',null);const dark=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=saved==='dark'||saved==='light'?saved:dark?'dark':'light';}
$('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;write(':theme',t);};
themeInit();
async function loadJSON(file){if(window.SSK_BUNDLE){const obj=window.SSK_BUNDLE[file];if(!obj)throw Error('Chýba dátový súbor.');return obj;}const r=await fetch('./data/'+file,{cache:'no-cache'});if(!r.ok)throw Error('Nepodarilo sa načítať dáta ('+r.status+').');return r.json();}
function validSupport(support) {
  if (support === undefined) return true;
  if (!support || !Array.isArray(support.headers) || support.headers.length < 2) return false;
  const isCell = cell => typeof cell === 'string' && cell.trim().length > 0;
  return Array.from(support.headers).every(isCell) &&
    Array.isArray(support.rows) && support.rows.length > 0 &&
    support.rows.every(row => Array.isArray(row) &&
      row.length === support.headers.length && Array.from(row).every(isCell));
}
function validateBank(data){if(!data||!Array.isArray(data.questions)||!data.questions.length)throw Error('Banka otázok je prázdna.');const ids=new Set();for(const q of data.questions){if(!q||typeof q.id!=='string'||ids.has(q.id)||typeof q.question!=='string'||typeof q.subtopic!=='string'||!Number.isInteger(q.level)||q.level<1||q.level>3||!Array.isArray(q.answers)||q.answers.length!==4||q.answers.some(a=>typeof a!=='string')||new Set(q.answers).size!==4||!Number.isInteger(q.correct)||q.correct<0||q.correct>=4||typeof q.explanation!=='string'||!validSupport(q.support))throw Error('Banka obsahuje neplatnú otázku.');ids.add(q.id);}return data.questions;}
function loadProgress(){const raw=read(storeKey(),{});progress={};if(raw&&typeof raw==='object'&&!Array.isArray(raw))for(const q of bank){const p=raw[q.id];if(p&&Number.isInteger(p.attempts)&&p.attempts>0&&typeof p.last==='boolean')progress[q.id]={attempts:p.attempts,last:p.last,correct:Number.isInteger(p.correct)?p.correct:0};}}
function updateProgress(q,ok){const old=progress[q.id]||{attempts:0,correct:0};progress[q.id]={attempts:old.attempts+1,correct:old.correct+(ok?1:0),last:ok};write(storeKey(),progress);}
function stat(list){return {seen:list.filter(q=>progress[q.id]).length,good:list.filter(q=>progress[q.id]?.last===true).length,bad:list.filter(q=>progress[q.id]?.last===false).length};}
function miniBar(pct){const b=el('div','bar'),d=el('div');d.style.width=pct+'%';b.append(d);return b;}
function updateSetup(){const s=stat(bank);$('metrics').replaceChildren();for(const [v,l] of [[s.seen+'/'+bank.length,'Vyskúšané'],[s.good,'Aktuálne správne'],[s.bad,'Na zopakovanie']]){const m=el('div','metric');m.append(el('b','',v),el('small','',l));$('metrics').append(m);}
$('overallBar').firstElementChild.style.width=(100*s.good/bank.length)+'%';
$('subtopics').replaceChildren();for(const name of new Set(bank.map(q=>q.subtopic))){const b=bank.filter(q=>q.subtopic===name), sc=stat(b),r=el('div','mini-row'),l=el('div','mini-label');l.append(el('span','',name),el('span','',sc.good+'/'+b.length));r.append(l,miniBar(100*sc.good/b.length));$('subtopics').append(r);}
$('retrySaved').disabled=!s.bad;$('retryNote').textContent=s.bad?'Zopakuješ '+s.bad+' otázok, na ktoré si naposledy odpovedal nesprávne.':'Zatiaľ nemáš nezvládnuté otázky.';
if(!storageAvailable)$('privacy').textContent='Bez registrácie · Úložisko nie je dostupné, pokrok platí iba do zatvorenia stránky.';
}
function renderHome(){document.title='SSK II Knowledge — Teória videa';$('topics').replaceChildren();for(const t of topics){const a=el('a','topic-card'),left=el('div');a.href='?tema='+encodeURIComponent(t.id);left.append(el('p','eyebrow','Téma '+t.id),el('h2','',t.title),el('p','subtle',t.description),el('span','tiny',t.count+' otázok'));a.append(left,el('span','arrow','→'));$('topics').append(a);}show('home');}
async function openTopic(t){topic=t;document.title=t.title+' — SSK II Knowledge';show('loading');try{bank=validateBank(await loadJSON(t.file));loadProgress();$('topicCode').textContent='Téma '+t.id+' · '+bank.length+' otázok';$('topicTitle').textContent=t.title;$('topicDesc').textContent=t.description;$('allCount').textContent=bank.length;$('focus').replaceChildren(new Option('Všetky podtémy','all'));for(const name of new Set(bank.map(q=>q.subtopic)))$('focus').append(new Option(name,name));count=10;$('mode').value='practice';setCount(10);updateFocus();updateSetup();show('setup');}catch(e){fail(e);}}
function fail(e){$('error').replaceChildren(el('h2','','Načítanie sa nepodarilo'),el('p','',e.message||'Neznáma chyba'),el('p','subtle','Pri verzii pre GitHub Pages používaj publikovanú HTTPS adresu. Pri lokálnom otvorení použi samostatnú HTML ukážku alebo lokálny HTTP server.'));const a=el('a','text-button','← Späť na úvod');a.href='./';$('error').append(a);show('error');}
function updateFocus(){const focus=$('focus').value,n=focus==='all'?bank.length:bank.filter(q=>q.subtopic===focus).length;$('allCount').textContent=n;document.querySelectorAll('.length').forEach(b=>b.disabled=b.dataset.count!=='all'&&Number(b.dataset.count)>n);if(count!=='all'&&count>n)setCount('all');$('focusNote').textContent=focus==='all'?'':'V tejto podtéme je '+n+' otázok.';}
$('focus').onchange=updateFocus;
function setCount(v){count=v;document.querySelectorAll('.length').forEach(b=>{const active=String(v)===b.dataset.count;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});}
document.querySelectorAll('.length').forEach(b=>b.onclick=()=>setCount(b.dataset.count==='all'?'all':Number(b.dataset.count)));
function choose(list,n,mode){if(mode==='adaptive'){const wrong=shuffle(list.filter(q=>progress[q.id]?.last===false)),unseen=shuffle(list.filter(q=>!progress[q.id])),good=shuffle(list.filter(q=>progress[q.id]?.last===true));return shuffle([...wrong,...unseen,...good].slice(0,n));}
 // Draw across subtopics for balanced coverage whenever the selected sample permits it.
 const groups=[...new Set(list.map(q=>q.subtopic))].map(s=>shuffle(list.filter(q=>q.subtopic===s)));
 const out=[];while(out.length<n&&groups.some(g=>g.length)){for(const g of shuffle(groups)){if(g.length&&out.length<n)out.push(g.pop());}}return shuffle(out);}
function launch(questions,mode){if(!questions.length)return;session=questions.map(q=>({q,opts:shuffle(q.answers.map((text,i)=>({text,i})))}));history=[];cursor=0;selected=null;sessionMode=mode;show('quiz');renderQuestion();}
$('start').onclick=()=>{const focus=$('focus').value, mode=$('mode').value;const list=focus==='all'?bank:bank.filter(q=>q.subtopic===focus);launch(choose(list,count==='all'?list.length:Math.min(count,list.length),mode),mode);};
$('retrySaved').onclick=()=>launch(shuffle(bank.filter(q=>progress[q.id]?.last===false)),'practice');
function quit(){if(history.length<session.length&&!confirm('Ukončiť tréning? Zodpovedané pokusy zostanú uložené.'))return;updateSetup();show('setup');}
$('quit').onclick=quit;$('backHome').onclick=()=>location.href=window.SSK_BUNDLE?location.pathname:'./';
if(window.SSK_BUNDLE)$('homeLink').href=location.pathname;
function createSupportTable({headers, rows}) {
  const table = el('table', 'question-support');
  table.createCaption().textContent = 'Podklad k otázke';

  const headings = table.createTHead().insertRow();
  for (const header of headers) {
    const cell = el('th', '', header);
    cell.scope = 'col';
    headings.append(cell);
  }

  const body = table.createTBody();
  for (const [label, ...values] of rows) {
    const row = body.insertRow();
    const cell = el('th', '', label);
    cell.scope = 'row';
    row.append(cell);
    for (const value of values) row.append(el('td', '', value));
  }
  return table;
}
function renderQuestion(){selected=null;const {q,opts}=session[cursor];$('quizMode').textContent=sessionMode==='exam'?'Sebatest':sessionMode==='adaptive'?'Cielený tréning':'Učenie';$('counter').textContent='Otázka '+(cursor+1)+' z '+session.length;$('score').textContent=sessionMode==='exam'?'Zodpovedané '+history.length:'Správne '+history.filter(h=>h.ok).length;$('quizBar').style.width=(100*history.length/session.length)+'%';$('qMeta').textContent=q.subtopic+' · '+['','Základná','Stredná','Pokročilá'][q.level];const heading=$('question');
heading.textContent=q.question;
if(heading.nextElementSibling?.classList.contains('question-support'))heading.nextElementSibling.remove();
if(q.support)heading.after(createSupportTable(q.support));
$('answers').replaceChildren();$('feedback').replaceChildren();$('next').classList.add('hidden');$('next').textContent=cursor===session.length-1?'Zobraziť výsledok →':'Ďalšia otázka →';opts.forEach((o,j)=>{const b=el('button','answer');b.type='button';b.append(el('span','letter','ABCD'[j]),el('span','answer-text',o.text),el('span','answer-mark'));b.onclick=()=>answer(j);$('answers').append(b);});$('question').focus({preventScroll:true});}
function answer(j){if(selected!==null)return;selected=j;const {q,opts}=session[cursor],o=opts[j],ok=o.i===q.correct;history.push({q,chosen:o.text,ok});updateProgress(q,ok);const btns=[...$('answers').children];btns.forEach((b,k)=>{b.disabled=true;if(sessionMode==='exam'){if(k===j){b.classList.add('chosen');b.lastChild.textContent='●';}}else if(opts[k].i===q.correct){b.classList.add('good');b.lastChild.textContent='✓';}else if(k===j){b.classList.add('bad');b.lastChild.textContent='✕';}});
if(sessionMode!=='exam'){const f=el('div','feedback-box'+(ok?'':' wrong'));f.append(el('strong','',ok?'Správne!':'Nesprávna odpoveď.'));if(!ok)f.append(el('p','','Tvoja odpoveď: '+o.text),el('p','','Správna odpoveď: '+q.answers[q.correct]));f.append(el('p','',q.explanation));$('feedback').append(f);}else $('feedback').append(el('p','tiny','Odpoveď zaznamenaná. Vysvetlenia uvidíš po dokončení sebatestu.'));
$('score').textContent=sessionMode==='exam'?'Zodpovedané '+history.length:'Správne '+history.filter(h=>h.ok).length;$('quizBar').style.width=(100*history.length/session.length)+'%';$('next').classList.remove('hidden');}
$('next').onclick=()=>{if(selected===null)return;if(cursor===session.length-1)finish();else{cursor++;renderQuestion();}};
function finish(){const n=history.length,g=history.filter(h=>h.ok).length,bad=history.filter(h=>!h.ok);$('resultTitle').textContent=topic.title+' · '+(sessionMode==='exam'?'Sebatest':'Učenie');$('percent').textContent=Math.round(100*g/n)+' %';$('resultCount').textContent=g+' / '+n+' správnych odpovedí';$('resultHeadline').textContent=g===n?'Výborne, bez chyby!':g/n>=.8?'Veľmi dobrý výsledok.':'Každá chyba je príležitosť učiť sa.';$('resultMessage').textContent=g===n?'Vráť sa k téme o niekoľko dní. Overíš si, či si vedomosti pamätáš s odstupom.':'Prečítaj si vysvetlenia. Potom zopakuj otázky, ktoré ti robili problém.';$('repeatWrong').disabled=!bad.length;$('review').replaceChildren();const sorted=[...bad,...history.filter(h=>h.ok)];for(const h of sorted){const d=el('details');d.open=!h.ok;const s=el('summary',h.ok?'status-good':'status-bad',(h.ok?'✓ ':'✕ ')+h.q.question);d.append(s);if(h.q.support)d.append(createSupportTable(h.q.support));d.append(el('p','','Tvoja odpoveď: '+h.chosen),el('p','','Správna odpoveď: '+h.q.answers[h.q.correct]),el('p','subtle',h.q.explanation));$('review').append(d);}show('result');}
$('repeatWrong').onclick=()=>launch(shuffle(history.filter(h=>!h.ok).map(h=>h.q)),'practice');
$('repeat').onclick=()=>{$('start').click();};
$('changeSettings').onclick=()=>{updateSetup();show('setup');};
$('resetProgress').onclick=()=>{if(confirm('Naozaj vymazať pokrok tejto témy z tohto prehliadača?')){progress={};write(storeKey(),{});updateSetup();}};
(async()=>{try{topics=await loadJSON('topics.json');if(!Array.isArray(topics)||!topics.length)throw Error('Chýba zoznam tém.');expectedTopic=new URLSearchParams(location.search).get('tema');const t=topics.find(x=>x.id===expectedTopic);if(t)await openTopic(t);else renderHome();}catch(e){fail(e);}})();
