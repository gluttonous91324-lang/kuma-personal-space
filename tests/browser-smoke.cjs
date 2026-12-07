'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');

async function check(browser,label,viewport){
  const context=await browser.newContext({viewport,deviceScaleFactor:1,reducedMotion:'reduce',isMobile:label!=='desktop',hasTouch:label!=='desktop'});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const file=pathToFileURL(path.join(process.cwd(),'index.html')).href;
  await page.goto(file,{waitUntil:'load',timeout:45000});
  await page.locator('.rpg-entry').first().waitFor({state:'visible'});
  const menu=page.locator('.rpg-entry');
  assert.equal(await menu.count(),6,label+': six menu entries');
  const dimensions=await page.evaluate(()=>({vw:innerWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
  assert.ok(dimensions.scroll<=dimensions.vw+2,label+': document horizontal overflow '+JSON.stringify(dimensions));
  const typography=await page.evaluate(()=>{
    const latin=document.querySelector('.rpg-display-latin'),name=document.querySelector('.rpg-id-text h1');
    const portrait=document.querySelector('.rpg-mark');
    const a=latin.getBoundingClientRect(),b=portrait.getBoundingClientRect();
    return {text:latin.textContent,width:latin.clientWidth,scrollWidth:latin.scrollWidth,overlap:a.right>b.left+2,
            family:getComputedStyle(latin).fontFamily,weight:getComputedStyle(latin).fontWeight,
            heading:name.getAttribute('aria-label')};
  });
  assert.equal(typography.text,'Yen Ke*',label+': personal name headline');
  assert.equal(typography.heading,'Yen Ke* 彥克');
  assert.ok(typography.family.includes('Baskerville')||typography.family.includes('Georgia'),label+': editorial serif font stack');
  assert.ok(typography.scrollWidth<=typography.width+2,label+': latin name text overflow '+JSON.stringify(typography));
  assert.equal(typography.overlap,false,label+': name overlaps illustration '+JSON.stringify(typography));
  await page.screenshot({path:'test-artifacts/'+label+'-intro.png',fullPage:true,animations:'disabled'});

  for(const id of ['about','ai','works','lifestyle','travel','curiosity']){
    await page.locator('.rpg-entry[data-target="'+id+'"]').click();
    const active=await page.locator('#'+id).evaluate(e=>e.classList.contains('active'));
    assert.ok(active,label+': failed to open chapter '+id);
    assert.equal(await page.locator('.panel.active').count(),1,label+': only one active panel');
  }

  await page.locator('.rpg-entry[data-target="about"]').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="systems"] .product-icon:visible').count(),4,label+': collapsed systems products');
  await page.locator('#product-more').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="systems"] .product-icon:visible').count(),5,label+': expanded systems products');
  await page.locator('[data-stage="materials"]').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="materials"] .product-icon:visible').count(),4,label+': collapsed materials after stage change');
  await page.locator('#product-more').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="materials"] .product-icon:visible').count(),8,label+': expanded materials products');
  await page.locator('[data-stage="development"]').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="development"] .product-icon:visible').count(),4,label+': collapsed development products');
  await page.locator('#product-more').click();
  assert.equal(await page.locator('.product-grid[data-product-stage="development"] .product-icon:visible').count(),6,label+': expanded development products');

  await page.locator('.rpg-entry[data-target="works"]').click();
  assert.equal(await page.locator('.work-thumb').count(),3);
  await page.screenshot({path:'test-artifacts/'+label+'-works.png',fullPage:true,animations:'disabled'});
  await page.locator('[data-gallery-index="0"]').click();
  await page.locator('#work-gallery-modal[open]').waitFor();
  await page.locator('[data-work-view="second"]').click();
  assert.ok((await page.locator('#gallery-view-image').getAttribute('src')).endsWith('coffee-dieline-2011.webp'));
  await page.locator('#gallery-view-image').evaluate(async img => { await img.decode(); });
  assert.ok(await page.locator('#gallery-view-image').evaluate(e=>e.complete&&e.naturalWidth>0),label+': coffee photo loads');
  await page.locator('#gallery-next').click();
  assert.ok((await page.locator('#gallery-view-image').getAttribute('src')).endsWith('sus-plan-2018.webp'));
  await page.locator('[data-work-view="second"]').click();
  assert.ok((await page.locator('#gallery-view-image').getAttribute('src')).endsWith('wardrobe-display.webp'));
  await page.locator('#gallery-close').click();
  assert.equal(await page.locator('#work-gallery-modal[open]').count(),0,label+': dialog closes');

  await page.locator('.rpg-entry[data-target="ai"]').click();
  assert.equal(await page.locator('.ai-tab').count(),5,label+': five AI projects');
  assert.equal(await page.locator('#app-prototypes').isVisible(),false,label+': app entries initially hidden');
  for(const id of ['credit','builders','kuma','lock']){
    await page.locator('.ai-tab[data-ai="'+id+'"]').click();
    assert.equal(await page.locator('#ai-detail').isVisible(),true,label+': four original project details visible');
    assert.equal(await page.locator('#app-prototypes').isVisible(),false,label+': app entries hidden on original project');
  }
  await page.locator('.ai-tab[data-ai="apps"]').click();
  assert.equal(await page.locator('.ai-tab[data-ai="apps"]').getAttribute('aria-selected'),'true');
  assert.equal(await page.locator('#ai-detail').isVisible(),false,label+': original detail hidden for APP');
  assert.equal(await page.locator('#app-prototypes').isVisible(),true,label+': fifth tab opens APP demos');
  await page.screenshot({path:'test-artifacts/'+label+'-ai-lab.png',fullPage:true,animations:'disabled'});
  assert.equal(await page.locator('#app-mini-state').textContent(),'02 / 04 LIGHTS ON');
  await page.locator('[data-mini-zone="1"]').click();
  assert.equal(await page.locator('#app-mini-state').textContent(),'03 / 04 LIGHTS ON');
  await page.locator('[data-mini-mode="lock"]').click();
  assert.equal(await page.locator('#app-mini-state').textContent(),'STATUS / LOCKED');
  await page.locator('#app-mini-lockbtn').click();
  assert.equal(await page.locator('#app-mini-state').textContent(),'STATUS / UNLOCKED');
  await page.locator('[data-mini-mode="lighting"]').click();
  assert.equal(await page.locator('#app-mini-state').textContent(),'03 / 04 LIGHTS ON');
  await page.screenshot({path:'test-artifacts/'+label+'-app-mini.png',fullPage:true,animations:'disabled'});
  const demoLinks=page.locator('#app-prototypes .app-work-copy a');
  assert.equal(await demoLinks.count(),2,label+': two interactive prototypes');
  const demoPage=await context.newPage();
  demoPage.on('pageerror',error=>errors.push('demo: '+error.message));
  await demoPage.goto(pathToFileURL(path.join(process.cwd(),'demos/interaction-showcase.html')).href+'#lighting',{waitUntil:'load'});
  assert.equal(await demoPage.locator('#lab-lighting').isVisible(),true);
  assert.equal(await demoPage.locator('[data-light]').count(),4);
  await demoPage.locator('[data-light="1"]').click();
  assert.equal(await demoPage.locator('[data-room="1"]').getAttribute('class'),'room on');
  await demoPage.locator('#tab-lock').click();
  assert.equal(await demoPage.locator('#lab-lock').isVisible(),true);
  await demoPage.locator('#lock-unlock').click();
  assert.equal(await demoPage.locator('#lock-state').textContent(),'已解鎖');
  assert.equal(await demoPage.locator('#bolt').getAttribute('class'),'unlocked');
  await demoPage.locator('#lock-lock').click();
  assert.equal(await demoPage.locator('#lock-state').textContent(),'已上鎖');
  await demoPage.screenshot({path:'test-artifacts/'+label+'-digital-demo.png',fullPage:true,animations:'disabled'});
  await demoPage.close();

  await page.locator('.rpg-entry[data-target="lifestyle"]').click();
  await page.locator('.interest[data-interest="home"] summary').click();
  await page.locator('.interest[data-interest="home"] [data-chapter-jump="works"]').click();
  assert.equal(await page.locator('#work-gallery-modal[open]').count(),1,label+': cross-chapter modal opens');
  await page.locator('#gallery-close').click();

  assert.deepEqual(errors,[],label+': browser Javascript errors');
  const dim2=await page.evaluate(()=>({vw:innerWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(dim2.scroll<=dim2.vw+2,label+': horizontal overflow after interactions '+JSON.stringify(dim2));
  console.log('PASS '+label+' '+viewport.width+'x'+viewport.height+' '+JSON.stringify(dim2));
  await context.close();
}
(async()=>{
  fs.mkdirSync('test-artifacts',{recursive:true});
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  try{
    await check(browser,'desktop',{width:1440,height:900});
    await check(browser,'mobile',{width:390,height:844});
    await check(browser,'landscape',{width:844,height:390});
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
