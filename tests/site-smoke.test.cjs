'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {existsSync,readFileSync} = require('node:fs');
const {Script,runInNewContext} = require('node:vm');
const root = new URL('../', 'file://' + __filename);
const read = p => readFileSync(new URL(p,root),'utf8');
const html=read('index.html');
const chapters=['about','ai','works','lifestyle','travel','curiosity'];
test('Six chapter IDs and navigation remain consistent',()=>{
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'Duplicate HTML ID');
  const targets=[...html.matchAll(/class="tile rpg-entry[^"]*" data-target="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(targets,chapters);
  for (const name of chapters) assert.match(html,new RegExp('<div id="'+name+'" class="panel(?: active)?"'));
  assert.equal((html.match(/class="ai-tab"/g)||[]).length,5);
  assert.equal((html.match(/data-stage="/g)||[]).length,3);
  assert.equal((html.match(/data-book-index="/g)||[]).length,6);
  const pins=[...html.matchAll(/<g class="marker" data-travel-index="(\d+)"/g)].map(m=>Number(m[1]));
  const buttons=[...html.matchAll(/<button type="button" data-travel-index="(\d+)"/g)].map(m=>Number(m[1]));
  assert.deepEqual(pins,[0,1,2,3,4,5,6,7,8]);
  assert.deepEqual(buttons,pins);
});
test('Local links resolve to repository files',()=>{
  const urls=[...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
  for(const url of urls){
    if(/^(https?:|mailto:|tel:|#|data:)/.test(url))continue;
    const file=url.split('?')[0];
    assert.ok(!file.includes('..'),'Invalid parent directory '+file);
    assert.ok(existsSync(new URL(file,root)),'Missing local asset: '+file);
  }
  for(const file of ['styles/base.css','styles/chapters.css','styles/navigation.css','styles/theme.css','scripts/navigation.js','scripts/chapters.js'])
    assert.ok(read(file).length>100,'Unexpectedly empty: '+file);
});
test('Every JavaScript source parses',()=>{
  for(const file of ['scripts/navigation.js','scripts/chapters.js','interactions.js'])
    assert.doesNotThrow(()=>new Script(read(file),{filename:file}));
});
test('Chapter menu switches panels and indicators',()=>{
  const events=[];
  const tiles=chapters.map((id,i)=>({
    dataset:{target:id},attrs:{'aria-pressed':String(i===0)},handlers:{},
    addEventListener(event,fn){this.handlers[event]=fn},
    getAttribute(attr){return this.attrs[attr]},
    setAttribute(attr,value){this.attrs[attr]=value},
    focus(){events.push(id)}
  }));
  const makeItem=(id)=>{const o={id,active:false};o.classList={toggle(k,v){o.active=v}};return o};
  const panels=chapters.map(makeItem),ticks=chapters.map(makeItem);
  const title={textContent:''},counter={textContent:''};
  const view={scrollTop:9,scrolled:false,scrollIntoView(){this.scrolled=true}};
  const jumpLinks=[
    {dataset:{chapterJump:'lifestyle',openInterest:'home'},handlers:{},addEventListener(e,fn){this.handlers[e]=fn}},
    {dataset:{chapterJump:'works',openWorkIndex:'1'},handlers:{},addEventListener(e,fn){this.handlers[e]=fn}}
  ];
  const home={open:false};
  const workButton={dataset:{galleryIndex:'1'},clicked:false,click(){this.clicked=true}};
  const document={
    querySelectorAll(s){return s==='.panel'?panels:s==='.rpg-entry'?tiles:s==='.rpg-status i'?ticks:s==='[data-chapter-jump]'?jumpLinks:s==='[data-gallery-index]'?[workButton]:[]},
    querySelector(s){return s==='.content-window'?view:s==='.interest[data-interest="home"]'?home:null},
    getElementById(s){return s==='window-name'?title:s==='rpg-counter'?counter:null}
  };
  const window={innerWidth:1200,matchMedia(){return {matches:false}}};
  runInNewContext(read('scripts/navigation.js'),{document,window});
  assert.equal(counter.textContent,'01 / 06');
  assert.equal(panels[0].active,true);
  tiles[4].handlers.click();
  assert.equal(counter.textContent,'05 / 06');
  assert.equal(title.textContent,'05 / TRAVEL LOG');
  assert.equal(panels[4].active,true);
  assert.equal(panels[0].active,false);
  assert.equal(ticks[4].active,true);
  assert.equal(tiles[4].attrs['aria-pressed'],'true');
  window.innerWidth=480;tiles[2].handlers.click();
  assert.equal(view.scrolled,true);
  let prevented=false;
  tiles[2].handlers.keydown({key:'ArrowDown',preventDefault(){prevented=true}});
  assert.equal(prevented,true);
  assert.ok(events.includes('lifestyle'));
  jumpLinks[0].handlers.click();
  assert.equal(counter.textContent,'04 / 06');
  assert.equal(panels[3].active,true);
  assert.equal(home.open,true);
  jumpLinks[1].handlers.click();
  assert.equal(counter.textContent,'03 / 06');
  assert.equal(panels[2].active,true);
  assert.equal(workButton.clicked,true);
});
test('SUS planning belongs to Works and finished display belongs to Lifestyle',()=>{
  const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
  const lifestyle=html.split('<div id="lifestyle" class="panel">')[1].split('<div id="works" class="panel">')[0];
  const gallery=read('interactions.js');
  assert.ok(works.includes('class="work-thumb work-featured" data-gallery-index="1"'));
  assert.ok(works.includes('<img src="assets/sus-plan-2018.webp"'));
  assert.ok(!lifestyle.includes('assets/sus-plan-2018.webp'));
  assert.ok(lifestyle.includes('data-interest="home"'));
  assert.ok(lifestyle.includes('assets/wardrobe-display.webp'));
  assert.ok(works.includes('data-chapter-jump="lifestyle" data-open-interest="home"'));
  assert.ok(lifestyle.includes('data-chapter-jump="works"'));
  assert.ok(gallery.includes('img.alt = entry.alt;'));
  assert.ok(gallery.includes('img.alt = shot.alt;'));
  assert.ok(gallery.includes('2018 年原始規劃'));
});

test('Works cards distinguish original 2018 planning from conceptual illustrations',()=>{
  const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
  const gallery=html.split('<dialog class="gallery-dialog"')[1].split('</dialog>')[0];
  assert.equal((works.match(/class="work-thumb/g)||[]).length,3);
  assert.match(works,/class="work-thumb work-featured" data-gallery-index="1"/);
  assert.match(works,/data-gallery-index="1"[^>]+><span class="work-media"><img src="assets\/sus-plan-2018\.webp"/);
  assert.match(works,/01 \/ ORIGINAL PLAN/);
  assert.match(works,/02 \/ ORIGINAL ARTWORK/);
  assert.match(works,/03 \/ CONCEPT/);
  assert.match(gallery,/id="gallery-context"/);
  assert.match(read('interactions.js'),/context:'原始規劃圖/);
  assert.match(read('styles/theme.css'),/#works \.work-thumb\.work-featured/);
});
test('Works viewer switches authentic Coffee and SUS sources, resets state, and maintains provenance',()=>{
  const source=read('interactions.js');
  const cards=[0,1,2].map(i=>({dataset:{galleryIndex:String(i)},events:{},focused:false,addEventListener(type,fn){this.events[type]=fn},focus(){this.focused=true}}));
  const views=['first','second'].map(kind=>({dataset:{workView:kind},attrs:{},textContent:'',events:{},addEventListener(type,fn){this.events[type]=fn},setAttribute(key,value){this.attrs[key]=value}}));
  const steps=[{textContent:''},{textContent:''},{textContent:''}];
  const dialog={open:false,events:{},showModal(){this.open=true},close(){this.open=false;this.events.close?.()},addEventListener(type,fn){this.events[type]=fn},querySelectorAll(selector){if(selector==='[data-work-view]')return views;if(selector==='[data-gallery-step]')return steps;return []}};
  const image={src:'',alt:''},title={textContent:''},description={textContent:''},context={textContent:''},counter={textContent:''},viewGroup={hidden:true,attrs:{},setAttribute(key,v){this.attrs[key]=v}},photoNote={textContent:'',hidden:true},journey={open:false};
  const buttons=Object.fromEntries(['gallery-close','gallery-prev','gallery-next'].map(id=>[id,{events:{},addEventListener(type,fn){this.events[type]=fn}}]));
  const elements={'work-gallery-modal':dialog,'gallery-view-image':image,'gallery-view-title':title,'gallery-view-description':description,'gallery-context':context,'gallery-counter':counter,'gallery-views':viewGroup,'gallery-photo-note':photoNote,'gallery-journey':journey,...buttons};
  const doc={readyState:'complete',events:{},querySelectorAll(selector){return selector==='[data-gallery-index]'?cards:[]},getElementById(id){return elements[id]||null},addEventListener(type,fn){this.events[type]=fn}};
  runInNewContext(source,{document:doc,window:{}});
  cards[0].events.click();
  assert.equal(dialog.open,true);
  assert.equal(image.src,'assets/coffee-front-2011.webp');
  assert.equal(viewGroup.hidden,false);
  assert.match(viewGroup.attrs['aria-label'],/Coffee Grinder/);
  assert.match(views[0].textContent,/包裝正面/);
  assert.match(views[1].textContent,/盒型展開/);
  views[1].events.click();
  assert.equal(image.src,'assets/coffee-dieline-2011.webp');
  assert.match(image.alt,/展開/);
  assert.match(photoNote.textContent,/非成品實拍/);
  assert.equal(views[1].attrs['aria-pressed'],'true');
  assert.match(steps[2].textContent,/成品照片尚未提供/);
  journey.open=true;
  buttons['gallery-next'].events.click();
  assert.equal(image.src,'assets/sus-plan-2018.webp');
  assert.equal(journey.open,false);
  assert.match(viewGroup.attrs['aria-label'],/SUS/);
  assert.match(views[0].textContent,/規劃圖/);
  assert.match(views[1].textContent,/完成陳列/);
  views[1].events.click();
  assert.equal(image.src,'assets/wardrobe-display.webp');
  assert.match(photoNote.textContent,/並非同時期/);
  assert.equal(views[1].attrs['aria-pressed'],'true');
  buttons['gallery-next'].events.click();
  assert.equal(counter.textContent,'3 / 3');
  assert.equal(viewGroup.hidden,true);
  assert.equal(photoNote.hidden,true);
  assert.match(context.textContent,/概念示意/);
  doc.events.keydown({key:'ArrowRight'});
  assert.equal(counter.textContent,'1 / 3');
  assert.equal(image.src,'assets/coffee-front-2011.webp','Coffee reopens with first design');
  assert.equal(viewGroup.hidden,false);
  buttons['gallery-close'].events.click();
  assert.equal(dialog.open,false);
  assert.equal(cards[0].focused,true);
});


test('Process gallery keeps three work cases and verified provenance',()=>{
  const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
  const modal=html.split('<dialog class="gallery-dialog"')[1].split('</dialog>')[0];
  const js=read('interactions.js');
  assert.equal((works.match(/class="work-thumb/g)||[]).length,3);
  assert.ok(modal.includes('id="gallery-views"'));
  assert.equal((modal.match(/data-work-view="/g)||[]).length,2);
  assert.equal((modal.match(/data-gallery-step="/g)||[]).length,3);
  assert.ok(js.includes("src:'assets/wardrobe-display.webp'"));
  assert.ok(js.includes('並非同時期、同角度拍攝'));
  assert.ok(js.includes('成品照片尚未提供'));
  assert.ok(js.includes('不是施工前後的實拍'));
});

test('2011 Coffee original design sources exist as WebP files, not mislabeled final photos',()=>{
  const front=readFileSync(new URL('assets/coffee-front-2011.webp',root));
  const dieline=readFileSync(new URL('assets/coffee-dieline-2011.webp',root));
  assert.equal(front.toString('ascii',0,4),'RIFF');
  assert.equal(dieline.toString('ascii',0,4),'RIFF');
  assert.equal(front.toString('ascii',8,12),'WEBP');
  assert.equal(dieline.toString('ascii',8,12),'WEBP');
  const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
  const content=read('interactions.js');
  assert.ok(works.includes('src="assets/coffee-front-2011.webp"'));
  assert.ok(works.includes('ORIGINAL ARTWORK · 2011'));
  assert.ok(content.includes("src:'assets/coffee-dieline-2011.webp'"));
  assert.ok(content.includes('成品照片尚未提供'));
  assert.ok(content.includes('不是施工前後的實拍'));
});

test('Career product collection progressively reveals original items without deleting them',()=>{
  const source=read('scripts/chapters.js');
  const scope=source.split('/* career-products-script */')[1];
  const selected=new Set();
  const makeClassList=()=>{
    const state=new Set();
    return {contains(v){return state.has(v)},add(v){state.add(v)},remove(v){state.delete(v)},toggle(v){if(state.has(v)){state.delete(v);return false}state.add(v);return true}};
  };
  const count={materials:8,development:6,systems:5};
  const grids=Object.entries(count).map(([key,n])=>{
    const nodes=Array.from({length:n},(_,i)=>({
      dataset:{productName:key+i,productEn:'Sample',productDesc:'Detail'},
      attrs:{'aria-pressed':'false'},
      handlers:{},addEventListener(k,fn){this.handlers[k]=fn},
      setAttribute(k,v){this.attrs[k]=v},
    }));
    return {dataset:{productStage:key},hidden:false,classList:makeClassList(),querySelectorAll(selector){return selector==='[data-product-index]'?nodes:[]},nodes};
  });
  const stages=Object.keys(count).map((k,i)=>({
    dataset:{stage:k},attrs:{'aria-pressed':String(i===2)},handlers:{},
    addEventListener(k,fn){this.handlers[k]=fn},
    getAttribute(k){return this.attrs[k]},
  }));
  const more={hidden:true,attrs:{},textContent:'',handlers:{},addEventListener(k,fn){this.handlers[k]=fn},setAttribute(k,v){this.attrs[k]=v}};
  const caption={textContent:''},desc={textContent:''};
  const doc={
    getElementById(k){return {'product-shelf':root,'product-more':more,'product-caption-name':caption,'product-caption-desc':desc}[k]||null},
    querySelectorAll(k){return k==='[data-stage]'?stages:[]}
  };
  const root={querySelectorAll(k){return k==='[data-product-stage]'?grids:[]}};
  runInNewContext("/* career-products-script */"+scope,{document:doc});
  assert.equal(more.hidden,false);
  assert.match(more.textContent,/另外 1 項/);
  assert.equal(more.attrs['aria-expanded'],'false');
  const systems=grids[2]; assert.equal(systems.hidden,false);
  more.handlers.click();
  assert.equal(systems.classList.contains('expanded'),true);
  assert.equal(more.attrs['aria-expanded'],'true');
  assert.equal(more.textContent,'收合商品');
  systems.nodes[4].handlers.click();
  assert.match(caption.textContent,/systems4/);
  stages[0].handlers.click();
  assert.equal(grids[0].hidden,false);
  assert.equal(grids[2].hidden,true);
  assert.equal(systems.classList.contains('expanded'),false);
  assert.match(more.textContent,/另外 4 項/);
  assert.equal(more.attrs['aria-expanded'],'false');
  more.handlers.click();
  assert.equal(grids[0].classList.contains('expanded'),true);
  stages[1].handlers.click();
  assert.match(more.textContent,/另外 2 項/);
  assert.equal(grids[0].classList.contains('expanded'),false);
});

test('Public APP prototype showcase is linked, self-contained and labeled as a simplified model',()=>{
 const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
 const ai=html.split('<div id="ai" class="panel">')[1].split('<div id="travel" class="panel">')[0];
 const showcase=read('demos/interaction-showcase.html');
 assert.doesNotMatch(works,/id="app-prototypes"/);
 assert.match(ai,/id="app-prototypes"/);
 assert.match(ai,/data-ai="apps"/);
 assert.match(ai,/aria-controls="app-prototypes"/);
 assert.match(ai,/role="tabpanel" aria-labelledby="ai-tab-apps" hidden/);
 assert.match(ai,/class="app-work-heading"/);
 assert.match(ai,/demos\/interaction-showcase\.html#lighting/);
 assert.match(ai,/demos\/interaction-showcase\.html#lock/);
 assert.ok(ai.includes('非官方 APP'));
 assert.ok(showcase.includes('無實機連線')||showcase.includes('不會與任何裝置連線'));
 assert.ok(showcase.includes('非商品設定值')||showcase.includes('並非商品設定值'));
 assert.ok(!showcase.includes('ELVD1102'));
 assert.ok(!showcase.includes('Panasonic'));
 assert.ok(!showcase.includes('WRT5344'));
 assert.ok(!showcase.includes('真實客戶資料'));
 assert.equal((showcase.match(/data-light="/g)||[]).length,4);
 assert.equal((showcase.match(/data-room="/g)||[]).length,4);
 assert.equal((showcase.match(/data-lab="/g)||[]).length,2);
 assert.ok(!showcase.includes('<script src="http'));
 assert.equal((html.match(/id="app-prototypes"/g)||[]).length,1);
 const script=showcase.match(/<script>([\s\S]*?)<\/script>/)[1];
 assert.doesNotThrow(()=>new Script(script,{filename:'demos/interaction-showcase.html'}));
});

test('AI LAB keeps four project tabs and a fifth APP simulation tab',()=>{
  const ai=html.split('<div id="ai" class="panel">')[1].split('<div id="travel" class="panel">')[0];
  const tabs=[...ai.matchAll(/class="ai-tab"[^>]*data-ai="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(tabs,['credit','builders','kuma','lock','apps']);
  assert.equal((ai.match(/id="app-prototypes"/g)||[]).length,1);
  assert.ok(!ai.includes('<details id="app-prototypes"'));
  const js=read('interactions.js');
  assert.ok(js.includes("box.hidden=isApps;"));
  assert.ok(js.includes("apps.hidden=!isApps;"));
  assert.ok(read('styles/theme.css').includes('#ai #app-prototypes[hidden]'));
});

test('APP miniature lighting and lock state interaction',()=>{
 const ai=html.split('<div id="ai" class="panel">')[1].split('<div id="travel" class="panel">')[0];
 const code=read('scripts/app-preview.js');assert.doesNotThrow(()=>new Script(code));
 assert.equal((ai.match(/data-mini-mode="/g)||[]).length,2);
 assert.equal((ai.match(/data-mini-zone="/g)||[]).length,4);
 assert.ok(!code.includes('fetch(')&&!code.includes('WebSocket'));
 const makeClasses=()=>{const v=new Set();return {toggle(k,on){on?v.add(k):v.delete(k)},contains(k){return v.has(k)}}};
 const modes=['lighting','lock'].map(t=>({dataset:{miniMode:t},handlers:{},attrs:{},addEventListener(k,fn){this.handlers[k]=fn},setAttribute(k,x){this.attrs[k]=x}}));
 const panels=['lighting','lock'].map(t=>({dataset:{miniPanel:t},hidden:false}));
 const rooms=Array.from({length:4},()=>({handlers:{},attrs:{},classList:makeClasses(),addEventListener(k,fn){this.handlers[k]=fn},setAttribute(k,x){this.attrs[k]=x}}));
 const lockBtn={handlers:{},attrs:{},textContent:'',addEventListener(k,fn){this.handlers[k]=fn},setAttribute(k,x){this.attrs[k]=x}};
 const box={classList:makeClasses()},out={textContent:''};
 const root={querySelectorAll(k){return k==='[data-mini-mode]'?modes:k==='[data-mini-panel]'?panels:k==='[data-mini-zone]'?rooms:[]},querySelector(k){return k==='.app-mini-case'?box:null}};
 const doc={getElementById(k){return {'app-mini':root,'app-mini-state':out,'app-mini-lockbtn':lockBtn}[k]||null}};
 runInNewContext(code,{document:doc});
 assert.equal(out.textContent,'02 / 04 LIGHTS ON');rooms[1].handlers.click();assert.equal(out.textContent,'03 / 04 LIGHTS ON');
 modes[1].handlers.click();assert.equal(out.textContent,'STATUS / LOCKED');assert.equal(panels[0].hidden,true);
 lockBtn.handlers.click();assert.equal(out.textContent,'STATUS / UNLOCKED');assert.ok(box.classList.contains('is-unlocked'));
 modes[0].handlers.click();assert.equal(out.textContent,'03 / 04 LIGHTS ON');
});
test('Homepage typography presents name, not a generic HELLO template',()=>{
 const aside=html.split('<aside class="aside rpg-aside">')[1].split('</aside>')[0];
 assert.ok(!aside.includes('HELLO,'));
 assert.match(aside,/<h1 aria-label="Yen Ke\* 彥克">/);
 assert.match(aside,/class="rpg-display-latin">Yen Ke/);
 assert.match(aside,/class="rpg-display-han" lang="zh-Hant">彥克/);
 assert.ok(aside.includes('assets/head-art.webp'));
 assert.ok(aside.includes('Panasonic · Sales &amp; Systems'));
 assert.ok(html.includes('styles/navigation.css?v=2-1'));
 assert.ok(html.includes('styles/theme.css?v=2-10'));
 const css=read('styles/navigation.css');
 assert.match(css,/font-kerning:normal/);
 assert.ok(!css.includes('font:italic 400 clamp(23px'));
});
test('HTML has no embedded style or functionality script blocks',()=>{
  assert.equal((html.match(/<style\b/g)||[]).length,0);
  assert.equal((html.match(/<script id=/g)||[]).length,0);
  assert.ok(html.includes('styles/navigation.css?v=2'));
  assert.ok(html.includes('scripts/navigation.js?v=2'));
  assert.ok(read('styles/theme.css').includes('--ps-accent'));
});
