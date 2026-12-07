
/* Quiet, accessible interactions. No frameworks, external APIs, or tracking. */
(() => {
  'use strict';
  const stages = {
    materials: {
      kicker: '01 / ELECTRICAL MATERIALS',
      title: '電材銷售｜商品與通路',
      text: '接觸過開關、插座、住宅用火災警報器、斷路器等商品，也負責代理店、工程通路、商品推廣與市場調查。這段經歷奠定了產品與市場的基礎，期間也曾擔任營業課長，參與團隊管理。'
    },
    development: {
      kicker: '02 / BUSINESS DEVELOPMENT',
      title: '開發業務｜跨商品提案',
      text: '從單一商品擴展到跨商品提案，思考不同商材如何對應客戶需求與建築現場的應用。工作重心逐漸從「介紹產品」延伸到「理解需求與提出方案」。'
    },
    systems: {
      kicker: '03 / SYSTEM SOLUTIONS',
      title: '系統商材｜現在的工作',
      text: '目前主要負責 F2W、HA、電子鎖等建築系統商材，連結日本 BU、代理店與專案現場。比起單一商品，更需要把技術、商業條件與實際使用情境一起考量。'
    }
  };
  const aiProjects = {
  "credit": {
    "kicker": "01 / BUSINESS × AI",
    "title": "債權主檔",
    "text": "將分散的債權資訊、額度條件與出貨前檢核整合成管理工具，讓日常判斷更有依據。",
    "features": "整合債權餘額、信用額度及出貨檢核，提供額度試算與管理總覽。",
    "purpose": "降低人工比對與重複計算，讓額度判斷有一致的基準及追蹤方式。",
    "practice": "出貨前確認可用額度，評估超額情況及追加額度需求，作為內部確認與決策的輔助。",
    "flow": [
      "資料整合",
      "條件檢核",
      "額度試算",
      "決策輔助"
    ]
  },
  "builders": {
    "kicker": "02 / RISK × OBSERVATION",
    "title": "建商變化預警模型",
    "text": "從公開資訊與風險訊號出發，建立持續觀察建商變化的個人分析專案。",
    "features": "彙整公開事件、追蹤建商動態及異常訊號，建立風險觀察與歷史紀錄。",
    "purpose": "減少重要資訊的漏報，將零散事件轉為可持續更新、比較的觀察資料。",
    "practice": "觀察合作對象及產業動態，當異常訊號出現時，作為進一步查證與風險評估的起點，而非信用判定。",
    "flow": [
      "公開資訊",
      "訊號追蹤",
      "交叉查證",
      "風險觀察"
    ]
  },
  "kuma": {
    "kicker": "03 / CREATIVITY × INTERACTION",
    "title": "Kuma OS 桌面女友",
    "text": "從個人興趣出發，探索桌面介面、角色互動與使用體驗，將創意轉化為可操作的作品。",
    "features": "以桌面角色與互動介面為核心，研究畫面呈現、操作流程及互動回饋的設計。",
    "purpose": "探索 AI 如何協助個人將想法轉為原型，並透過反覆調整改善使用體驗。",
    "practice": "作為個人介面設計與互動開發的實驗場，測試構想、觀察操作體驗，再逐步修正設計。",
    "flow": [
      "創意構想",
      "介面設計",
      "互動原型",
      "體驗改善"
    ]
  },
  "lock": {
    "kicker": "04 / SERVICE × AI · 2026 MVP",
    "title": "B2B 電子鎖 AI 營運管理儀錶板",
    "text": "2026 年 AI 應用競賽作品。以新商品導入期的售服與案件管理需求為出發點，將營運資料整合成可操作的 MVP。",
    "features": "整合案件進度、售服紀錄、費用與異常資訊；以 Excel 規則篩選搭配 AI 摘要、待辦及改善建議。",
    "purpose": "減少重複整理及漏追，建立可持續追蹤、人工確認與改善回饋的管理方式。",
    "practice": "用模擬資料展示案件優先度、售服異常及月報整理。AI 輔助判讀，資料不足標示需確認，最終由人員複核。",
    "flow": [
      "案件匯入",
      "規則篩選",
      "AI 摘要",
      "人工確認"
    ]
  }
};
  const works = [
    {
      src:'assets/coffee-front-2011.webp',
      alt:'2011 年 Coffee Grinder 包裝正面原始設計稿',
      context:'2011 年原始設計稿 · GRAPHIC / PACKAGING',
      title:'Coffee Grinder｜包裝設計',
      desc:'2011 年製作的 Coffee Grinder 包裝視覺與盒型展開原稿，從平面設計延伸到實際紙盒製作，當時曾做成盒子供朋友使用。現存素材為設計稿，成品照片尚未提供。',
      views:{
        aria:'Coffee Grinder 包裝正面與盒型展開圖',
        first:{
          src:'assets/coffee-front-2011.webp',
          alt:'Coffee Grinder 2011 年包裝正面原始設計稿，紅色邊框與飛馬識別圖',
          context:'2011 · 包裝正面原始設計稿',
          tab:'包裝正面 · 2011',
          note:'2011 年的實際設計稿，非紙盒成品照片。'
        },
        second:{
          src:'assets/coffee-dieline-2011.webp',
          alt:'2011 年 Coffee Grinder 盒型展開原始設計圖，包含各面印刷配置',
          context:'2011 · 盒型展開原始設計稿',
          tab:'盒型展開 · 2011',
          note:'原始盒型展開稿標示 2011.08.28；並非成品實拍。'
        }
      },
      journey:[
        '構想｜設計包裝識別、主視覺與紅白配色',
        '實作｜繪製平面及盒型展開圖，並曾製成紙盒供朋友使用',
        '現存素材｜2011 年兩份原始設計稿；成品照片尚未提供'
      ]
    },
    {
      src:'assets/sus-plan-2018.webp',alt:'2018 年個人 SUS 架配置規劃原圖',
      context:'原始規劃圖 · 2018 / SPACE PLANNING',
      title:'SUS 架｜2018 年原始規劃',
      desc:'這是本人 2018 年製作的實際配置規劃圖。依照吊掛、層板與收納需求安排空間，並在完成後持續依生活方式調整。',
      views:{
        aria:'SUS 架 2018 年原始規劃與完成後實拍',
        first:{
          src:'assets/sus-plan-2018.webp',
          alt:'2018 年本人製作的 SUS 架配置規劃原圖',
          context:'原始規劃圖 · 2018 / SPACE PLANNING',
          tab:'規劃圖 · 2018',
          note:'2018 年實際規劃圖：記錄衣物吊掛、層板及收納區的配置。'
        },
        second:{
          src:'assets/wardrobe-display.webp',
          alt:'SUS 架完成後於居家空間的衣物、包款與收納陳列實拍',
          context:'完成後的生活實拍 · PERSONAL SPACE',
          tab:'完成陳列 · 實拍',
          note:'完成後的使用實況；照片與 2018 年規劃圖並非同時期、同角度拍攝。'
        }
      },
      journey:[
        '規劃｜以空間尺寸、吊掛與收納需求配置 SUS 架',
        '實作｜依規劃組裝，並在日常使用中調整擺放方式',
        '成果｜衣物、包款與物件收納的實際完成陳列'
      ]
    },
    {
      src:'assets/surface-renovation.svg',alt:'家具表面更新概念示意圖',
      context:'概念示意 · SURFACE / MATERIAL',
      title:'家具與空間改造｜表面更新',
      desc:'研究家具貼皮、磁磚貼皮與油漆的材質、配色及應用方式，在保留既有家具的前提下思考空間更新。圖片是概念示意，不是施工前後的實拍。',
      journey:[
        '出發點｜不大幅更換家具，重新思考空間氛圍',
        '研究方向｜貼皮、油漆及材質搭配的視覺效果',
        '目前素材｜僅有概念示意；未提供施工前後實拍'
      ]
    }
  ];
  function animateContent(box) {
    box.classList.remove('is-changing');
    void box.offsetWidth;
    box.classList.add('is-changing');
  }
  function setupTimeline() {
    const buttons = [...document.querySelectorAll('[data-stage]')];
    const box = document.getElementById('timeline-detail');
    if (!buttons.length || !box) return;
    const kicker = document.getElementById('stage-kicker');
    const title = document.getElementById('stage-title');
    const text = document.getElementById('stage-text');
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      const stage = stages[btn.dataset.stage];
      if (!stage) return;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      kicker.textContent = stage.kicker;
      title.textContent = stage.title;
      text.textContent = stage.text;
      animateContent(box);
    }));
  }
  function setupAI() {
    (function setupAI(doc,projects,animate){
 const buttons=[...doc.querySelectorAll('[data-ai]')],box=doc.getElementById('ai-detail');if(!buttons.length||!box)return;
 const fields={kicker:doc.getElementById('ai-kicker'),title:doc.getElementById('ai-title'),text:doc.getElementById('ai-text'),features:doc.getElementById('ai-features'),purpose:doc.getElementById('ai-purpose'),practice:doc.getElementById('ai-practice')};
 const flow=[...box.querySelectorAll('[data-ai-flow]')];
 const apps=doc.getElementById('app-prototypes');
 function select(btn,withAnimation){
  const isApps=btn.dataset.ai==='apps';
  const p=projects[btn.dataset.ai];
  if(!isApps&&!p)return;
  buttons.forEach(b=>{b.setAttribute('aria-selected',String(b===btn));b.tabIndex=b===btn?0:-1});
  box.hidden=isApps;
  if(apps)apps.hidden=!isApps;
  if(isApps)return;
  Object.keys(fields).forEach(k=>{if(fields[k])fields[k].textContent=p[k]});
  flow.forEach((e,i)=>{e.textContent=p.flow[i]||''});
  if(withAnimation)animate(box);
 }
 buttons.forEach((btn,index)=>{btn.addEventListener('click',()=>select(btn,true));btn.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(index+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click()})});select(buttons.find(b=>b.getAttribute('aria-selected')==='true')||buttons[0],false);
})(document,aiProjects,animateContent);
  }

  function setupGallery() {
    const buttons = [...document.querySelectorAll('[data-gallery-index]')];
    const dialog = document.getElementById('work-gallery-modal');
    if (!buttons.length || !dialog || typeof dialog.showModal !== 'function') return;
    const img = document.getElementById('gallery-view-image');
    const title = document.getElementById('gallery-view-title');
    const desc = document.getElementById('gallery-view-description');
    const context = document.getElementById('gallery-context');
    const counter = document.getElementById('gallery-counter');
    const views = document.getElementById('gallery-views');
    const viewButtons = [...dialog.querySelectorAll('[data-work-view]')];
    const photoNote = document.getElementById('gallery-photo-note');
    const journey = document.getElementById('gallery-journey');
    const journeyItems = [...dialog.querySelectorAll('[data-gallery-step]')];
    let current = 0;
    let opener = null;
    function showView(kind) {
      const entry = works[current];
      if (!entry.views) return;
      const selected = kind === 'second' ? 'second' : 'first';
      const shot = entry.views[selected];
      img.src = shot.src;
      img.alt = shot.alt;
      if (context) context.textContent = shot.context;
      if (photoNote) photoNote.textContent = shot.note;
      viewButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.workView === selected)));
    }
    function show(index) {
      current = (index + works.length) % works.length;
      const entry = works[current];
      img.src = entry.src;
      img.alt = entry.alt;
      title.textContent = entry.title;
      if (context) context.textContent = entry.context;
      desc.textContent = entry.desc;
      counter.textContent = (current + 1) + ' / ' + works.length;
      if (journey) journey.open = false;
      journeyItems.forEach((item,i) => {item.textContent = entry.journey[i] || '';});
      if (views) {
        views.hidden = !entry.views;
        if (entry.views) views.setAttribute('aria-label', entry.views.aria);
      }
      if (entry.views) viewButtons.forEach(button => {button.textContent = entry.views[button.dataset.workView].tab;});
      if (photoNote) {photoNote.hidden = !entry.views; photoNote.textContent = '';}
      if (entry.views) showView('first');
    }
    viewButtons.forEach(button => button.addEventListener('click', () => showView(button.dataset.workView)));
    buttons.forEach(btn => btn.addEventListener('click', () => {
      opener = btn;
      show(Number(btn.dataset.galleryIndex));
      dialog.showModal();
    }));
    document.getElementById('gallery-close')?.addEventListener('click',()=>dialog.close());
    document.getElementById('gallery-prev')?.addEventListener('click',()=>show(current-1));
    document.getElementById('gallery-next')?.addEventListener('click',()=>show(current+1));
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>opener?.focus());
    document.addEventListener('keydown',e=>{
      if(!dialog.open)return;
      if(e.key==='ArrowLeft')show(current-1);
      if(e.key==='ArrowRight')show(current+1);
    });
  }
  function setupInterests(){
    const cards=[...document.querySelectorAll('.interest[data-interest]')];
    const imgOne=document.getElementById('interest-photo-one');
    const imgTwo=document.getElementById('interest-photo-two');
    const labelOne=document.getElementById('interest-caption-one');
    const labelTwo=document.getElementById('interest-caption-two');
    const gallery=document.getElementById('lifestyle-preview');
    if(!cards.length||!imgOne||!imgTwo||!gallery)return;
    const previews={
      overview:[
        {src:'assets/wardrobe-display.webp',alt:'衣物、包款與收納架的個人空間陳列',caption:'男裝與包款陳列'},
        {src:'assets/bag-detail.webp',alt:'個人拍攝的男士皮革包款',caption:'皮革包款'}
      ],
      japan:[
        {src:'assets/japan-select.webp',alt:'日本 IKEDA SELECT 選物店招牌照片',caption:'日本選物'},
        {src:'assets/textile-editorial.svg',alt:'男裝布料紋理及低彩度配色概念插畫',caption:'材質與配色（示意）'}
      ],
      reading:[
        {src:'assets/lifestyle-reading.svg',alt:'閱讀書本的概念插畫，尚無實際照片',caption:'閱讀（插畫）'},
        {src:'assets/lifestyle-ideas.svg',alt:'閱讀筆記與思考的概念插畫，尚無實際照片',caption:'思考（插畫）'}
      ],
      exercise:[
        {src:'assets/jex-broken.webp',alt:'2026 年 10 月 8 日 JEX 木柄競技跳繩斷裂後的實拍，兩個斷端清晰可見',caption:'2026.10.08｜八年的跳繩，正式退役'},
        {src:'assets/fitness-history.webp',alt:'2018 年 10 月個人歷史體脂率紀錄圖表',caption:'2018 年 10 月｜身體數據紀錄'}
      ],
      home:[
        {src:'assets/wardrobe-display.webp',alt:'實際完成後的 SUS 架衣物與包款陳列',caption:'完成後｜衣物與包款陳列'},
        {src:'assets/sus-storage.webp',alt:'SUS 架實際使用時的衣物與收納細節',caption:'日常使用｜收納細節'}
      ]
    };
    let current='overview';
    function updateGallery(key){
      if(key===current||!previews[key])return;
      current=key;
      const [first,second]=previews[key];
      imgOne.src=first.src;
      imgOne.alt=first.alt;
      imgTwo.src=second.src;
      imgTwo.alt=second.alt;
      labelOne.textContent=first.caption;
      labelTwo.textContent=second.caption;
      gallery.classList.remove('is-updating');
      void gallery.offsetWidth;
      gallery.classList.add('is-updating');
    }
    cards.forEach(card=>card.addEventListener('toggle',()=>{
      if(card.open){
        cards.filter(other=>other!==card&&other.open).forEach(other=>{other.open=false;});
      }
      const active=cards.find(other=>other.open);
      updateGallery(active?.dataset.interest||'overview');
    }));
  }
  function init(){
    setupTimeline();
    setupAI();
    setupGallery();
    setupInterests();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
