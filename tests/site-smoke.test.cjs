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
  assert.equal((html.match(/class="ai-tab"/g)||[]).length,4);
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
    {dataset:{chapterJump:'works'},handlers:{},addEventListener(e,fn){this.handlers[e]=fn}}
  ];
  const home={open:false};
  const document={
    querySelectorAll(s){return s==='.panel'?panels:s==='.rpg-entry'?tiles:s==='.rpg-status i'?ticks:s==='[data-chapter-jump]'?jumpLinks:[]},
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
});
test('SUS planning belongs to Works and finished display belongs to Lifestyle',()=>{
  const works=html.split('<div id="works" class="panel">')[1].split('<div id="ai" class="panel">')[0];
  const lifestyle=html.split('<div id="lifestyle" class="panel">')[1].split('<div id="works" class="panel">')[0];
  const gallery=read('interactions.js');
  assert.ok(works.includes('data-gallery-index="1"><img src="assets/sus-plan-2018.webp"'));
  assert.ok(!lifestyle.includes('assets/sus-plan-2018.webp'));
  assert.ok(lifestyle.includes('data-interest="home"'));
  assert.ok(lifestyle.includes('assets/wardrobe-display.webp'));
  assert.ok(works.includes('data-chapter-jump="lifestyle" data-open-interest="home"'));
  assert.ok(lifestyle.includes('data-chapter-jump="works"'));
  assert.ok(gallery.includes('img.alt=entry.alt;'));
  assert.ok(gallery.includes('2018 年原始規劃'));
});
test('HTML has no embedded style or functionality script blocks',()=>{
  assert.equal((html.match(/<style\b/g)||[]).length,0);
  assert.equal((html.match(/<script id=/g)||[]).length,0);
  assert.ok(html.includes('styles/navigation.css?v=2'));
  assert.ok(html.includes('scripts/navigation.js?v=2'));
  assert.ok(read('styles/theme.css').includes('--ps-accent'));
});
