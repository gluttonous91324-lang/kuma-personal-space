/* travel-script */

(()=>{'use strict';const data=[["美國","USA",-98,39,-12,-12,"美國的魅力在於尺度與多樣性。城市與自然、不同文化與生活方式之間的反差，讓人有機會跳脫習慣的視角。"],["新加坡","SINGAPORE",103.82,1.35,-10,17,"新加坡讓人想到城市規劃與效率。建築、綠化與公共空間如何共存，是很值得觀察的設計課題。"],["日本","JAPAN",138,36,21,-7,"日本是我很喜歡旅行的地方。無論百貨選物、包裝設計或街道空間，日常生活裡的小細節，往往就是最有趣的地方。"],["捷克","CZECHIA",15.5,49.8,-24,-15,"捷克的歷史街區與古典建築，提供了另一種觀看城市的角度。比起快速走訪景點，更值得慢慢感受街道的尺度與時間感。"],["奧地利","AUSTRIA",14.2,47.5,22,15,"奧地利的建築、藝術與城市文化，讓人思考美感如何融入日常，而不只是存在於博物館與藝術作品中。"],["韓國","KOREA",127.8,36,0,-18,"韓國的流行文化與商業設計很有辨識度。不同於日本的美感與品牌表達方式，也是一種有趣的對照。"],["澳門","MACAU",113.54,22.2,-18,15,"澳門的特色在於不同文化在同一座城市交會。中西建築、街道與現代商業空間的並置，有著獨特的反差。"],["東澳","EAST AUSTRALIA",151,-33,7,14,"東澳的海岸、都市與開闊空間，讓人想到另一種生活節奏。城市不一定要與自然分離，也能留出更多喘息的空間。"],["西澳","WESTERN AUSTRALIA",115.86,-31.95,-9,14,"西澳的魅力在於開闊的自然尺度。相較密集的都市生活，廣闊的地景與海岸提供了一種不同的空間想像。"]],origin=[603.1308,115.934],map=document.getElementById('travel-map'),plane=document.getElementById('travel-plane');if(!map||!plane)return;
const markers=[...map.querySelectorAll('.marker')],routes=[...map.querySelectorAll('.travel-route')],buttons=[...document.querySelectorAll('.travel-choices button')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');let selected=-1,version=0,last=null,angle=0;
function place(x,y,a){plane.setAttribute('transform','translate('+x+' '+y+') rotate('+a+')')}
function activate(i,fly){if(!data[i])return;if(selected===i&&!fly)return;selected=i;const p=data[i];document.getElementById('travel-kicker').textContent='TRAVEL NOTES '+String(i+1).padStart(2,'0')+' / '+p[1];document.getElementById('travel-title').textContent=p[0];document.getElementById('travel-copy').textContent=p[6];markers.forEach((e,j)=>{e.classList.toggle('active',i===j);e.setAttribute('aria-pressed',String(i===j))});buttons.forEach((e,j)=>e.setAttribute('aria-pressed',String(i===j)));routes.forEach((e,j)=>e.classList.toggle('active',i===j));const run=++version;if(!fly)return;map.classList.remove('plane-cursor');last=null;const route=routes[i],len=route.getTotalLength(),start=performance.now();function frame(now){if(run!==version)return;const t=reduced.matches?1:Math.min(1,(now-start)/760),s=len*t,a=route.getPointAtLength(s),b=route.getPointAtLength(Math.min(len,s+1)),c=route.getPointAtLength(Math.max(0,s-1));place(a.x,a.y,Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI);if(t<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
markers.forEach((e,i)=>{e.addEventListener('pointerenter',ev=>{if(fine.matches&&ev.pointerType==='mouse')activate(i,false)});e.addEventListener('click',()=>activate(i,!fine.matches));e.addEventListener('focus',()=>activate(i,true));e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();activate(i,true)}})});
buttons.forEach((e,i)=>{e.addEventListener('click',()=>activate(i,true));e.addEventListener('pointerenter',ev=>{if(fine.matches&&ev.pointerType==='mouse')activate(i,true)})});
map.addEventListener('pointermove',e=>{if(reduced.matches||!fine.matches||e.pointerType!=='mouse')return;const matrix=map.getScreenCTM();if(!matrix)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());version++;map.classList.add('plane-cursor');if(last&&Math.hypot(p.x-last.x,p.y-last.y)>1)angle=Math.atan2(p.y-last.y,p.x-last.x)*180/Math.PI;place(p.x,p.y,angle);last=p});
map.addEventListener('pointerleave',()=>{map.classList.remove('plane-cursor');last=null;if(selected>=0){const r=routes[selected],len=r.getTotalLength(),p=r.getPointAtLength(len),q=r.getPointAtLength(Math.max(0,len-1));place(p.x,p.y,Math.atan2(p.y-q.y,p.x-q.x)*180/Math.PI)}else place(origin[0],origin[1],0)});

})();

;
/* curiosity-script */
(()=>{'use strict';const items=[["外星人","EXTRATERRESTRIAL LIFE","宇宙中是否存在其他生命？從地外生命搜尋、可能的生命條件，到人類對未知文明的想像。"],["獵奇","UNUSUAL PHENOMENA","對罕見、反常或難以解釋的現象感興趣；比起直接相信傳聞，更想了解背後的原因與證據。"],["模型","MODELS & MINIATURES","喜歡透過模型、縮小比例與細節，觀察物件的結構、造型及設計，也享受把想像變成實體的過程。"],["未知領域","THE UNKNOWN","對還沒有答案的問題保持好奇。從陌生知識開始，逐步理解原理、證據與仍待解答的部分。"],["科技","TECHNOLOGY","科技如何改變工作、生活與人類的能力？關注 AI、機器人及新技術帶來的實際可能性。"],["文明","CIVILIZATION","人類如何形成社會、文化與制度，又如何在不同時代累積知識與改變生活方式。"],["未來趨勢","FUTURE TRENDS","關注科技、人口、產業與社會的長期變化，思考今天的新發展可能如何影響未來。"]],nodes=[...document.querySelectorAll('[data-curiosity]')];function choose(i){if(!items[i])return;nodes.forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)));document.getElementById('curiosity-kicker').textContent=items[i][1];document.getElementById('curiosity-title').textContent=items[i][0];document.getElementById('curiosity-copy').textContent=items[i][2];}nodes.forEach((n,i)=>{n.addEventListener('click',()=>choose(i));n.addEventListener('focus',()=>choose(i));n.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choose(i)});});})();
;
/* reading-script */

(()=>{'use strict';const books=[["人類大歷史","Yuval Noah Harari","讓我從更宏觀的角度理解人類文明。許多我們習以為常的制度與價值觀，其實都是人類在歷史中逐步建立的共同認知。","https://tw.buy.yahoo.com/gdsale/A1501052-11233360.html"],["人類大命運","Yuval Noah Harari","當科技逐漸突破人類原有的限制，未來真正值得思考的，可能不只是科技能做到什麼，而是人類希望成為什麼。","https://d26olvxuieoyaa.cloudfront.net/catalog/product/cache/1/small_image/1000x1000/9df78eab33525d08d6e5fb8d27136e95/9/7/9789865258917.jpg"],["原則","Ray Dalio","與其每次遇到問題都重新做判斷，不如從經驗中建立一套可以反覆運用、驗證與修正的原則。","https://buybookbook.com/products/product-2843"],["黑天鵝效應","Nassim Nicholas Taleb","世界並不總是按照預期發展。比起執著於精準預測未來，我更在意思考有哪些可能被忽略的風險，以及如何面對不確定性。","https://www.locuspublishing.com/book/detail/559"],["刻意練習","Anders Ericsson & Robert Pool","經驗的累積不一定等於能力的提升。真正的進步來自發現不足、接受回饋，並持續調整自己的方法。","https://www.popularonline.com.my/default/catalog/product/view/id/90921/?did=6142"],["快思慢想","Daniel Kahneman","人往往比自己想像中更容易受到直覺與認知偏誤影響。即使是自己深信不疑的判斷，也值得重新檢視。","https://www.popularonline.com.my/default/catalog/product/view/id/100352/s/4713510945049/category/118/?did=8"]];
const shelf=document.getElementById('reading-shelf'),gallery=document.getElementById('lifestyle-preview'),reading=document.querySelector('.interest[data-interest="reading"]');if(!shelf||!gallery||!reading)return;
const cards=[...document.querySelectorAll('#lifestyle .interest[data-interest]')],buttons=[...shelf.querySelectorAll('[data-book-index]')];
function select(i){const b=books[i];if(!b)return;buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));document.getElementById('reading-author').textContent=String(i+1).padStart(2,'0')+' / '+b[1];document.getElementById('reading-title').textContent=b[0];document.getElementById('reading-note').textContent=b[2];document.getElementById('reading-source').href=b[3]}
buttons.forEach((button,i)=>{button.addEventListener('click',()=>select(i));button.addEventListener('focus',()=>select(i));button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(i)});const img=button.querySelector('img');const fail=()=>{img.hidden=true};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()});
const japan=document.querySelector('.interest[data-interest="japan"]'),room=document.getElementById('select-room');
function syncInterestPanels(reading,japan,shelf,gallery,room){
 const active=reading.open,selected=japan.open&&!active;shelf.hidden=!active;room.hidden=!selected;gallery.hidden=active||selected;
}
function sync(){if(japan&&room)syncInterestPanels(reading,japan,shelf,gallery,room);else{shelf.hidden=!reading.open;gallery.hidden=reading.open}}
cards.forEach(c=>c.addEventListener('toggle',sync));sync();select(0)
})();

;
/* select-room-script */
(function setupSelectRoom(doc,items){
 const room=doc.getElementById('select-room');if(!room)return;
 const buttons=[...room.querySelectorAll('[data-select-index]')];
 function choose(i){const p=items[i];if(!p)return;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  room.style.setProperty('--select-tint',p[3]);room.style.setProperty('--select-accent',p[4]);
  doc.getElementById('select-kicker').textContent=String(i+1).padStart(2,'0')+' / '+p[1];
  doc.getElementById('select-title').textContent=p[0];doc.getElementById('select-copy').textContent=p[2];
 }
 buttons.forEach((button,i)=>{button.addEventListener('click',()=>choose(i));button.addEventListener('focus',()=>choose(i));button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choose(i)});});
 choose(0);
})(document,[["男裝","MENSWEAR","喜歡觀察服裝的剪裁、輪廓與低彩度配色。","#eeeee8","#667568"],["包款","BAG COLLECTION","比起品牌辨識度，更在意皮革材質、結構、比例與使用機能。","#ece6dc","#81705b"],["鞋款","FOOTWEAR","喜歡觀察鞋款的輪廓、材質、鞋底結構與整體搭配，在造型和日常舒適度之間找到平衡。","#f2eee4","#8f7454"],["陳列","VISUAL MERCHANDISING","衣物、包款與收納依照色彩、材質及日常使用方式排列。將選物店的陳列概念，轉化成自己的生活秩序。","#e9ece7","#657c76"]]);
;
/* travel-pref-script */
(function setupTravelPreferences(doc,items,defaultCopy){
 const buttons=[...doc.querySelectorAll('[data-travel-pref]')],copy=doc.getElementById('travel-pref-copy');if(!copy||buttons.length!==items.length)return;
 function choose(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));copy.textContent=items[i]?.[2]||defaultCopy;}
 buttons.forEach((b,i)=>{b.addEventListener('click',()=>choose(i));b.addEventListener('focus',()=>choose(i));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choose(i)});});
 choose(-1);
})(document,[["城市建築","ARCHITECTURE","觀察建築的比例、材質，以及城市空間如何與日常生活相連。"],["百貨選物","SHOPPING","喜歡逛百貨與選物店，欣賞不同品牌的設計、陳列與細節。"],["街道探索","CITY WALK","沿著街道慢慢走，觀察商店、街景與不同城市的生活氣氛。"],["悠閒步調","SLOW TRAVEL","不追求塞滿行程，保留時間給咖啡、休息與臨時發現的小事。"]],"比起走遍所有景點，更喜歡按照自己的步調，觀察不同城市的日常。");
;
/* career-products-script */
(function setupProductShelf(doc){
 const root=doc.getElementById('product-shelf');if(!root)return;
 const stages=[...doc.querySelectorAll('[data-stage]')],grids=[...root.querySelectorAll('[data-product-stage]')],
       name=doc.getElementById('product-caption-name'),desc=doc.getElementById('product-caption-desc'),
       more=doc.getElementById('product-more'),previewCount=4;
 let activeGrid=null;
 function resetCaption(){
  name.textContent='商品小展櫃';
  desc.textContent='點選商品，查看相關介紹。';
  grids.forEach(g=>g.querySelectorAll('[data-product-index]').forEach(b=>b.setAttribute('aria-pressed','false')));
 }
 function syncMore(){
  if(!more||!activeGrid)return;
  const total=activeGrid.querySelectorAll('[data-product-index]').length;
  const expanded=activeGrid.classList.contains('expanded');
  more.hidden=total<=previewCount;
  more.setAttribute('aria-expanded',String(expanded));
  more.textContent=expanded?'收合商品':`查看全部商品（另外 ${total-previewCount} 項）`;
 }
 function show(key){
  grids.forEach(g=>{
   g.hidden=g.dataset.productStage!==key;
   g.classList.remove('expanded');
   if(!g.hidden)activeGrid=g;
  });
  resetCaption();
  syncMore();
 }
 grids.forEach(g=>{
  const buttons=[...g.querySelectorAll('[data-product-index]')];
  buttons.forEach(b=>{
   function select(){
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    name.textContent=b.dataset.productName+' / '+b.dataset.productEn;
    desc.textContent=b.dataset.productDesc;
   }
   b.addEventListener('click',select);
   b.addEventListener('focus',select);
   b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select()});
  });
 });
 stages.forEach(b=>b.addEventListener('click',()=>show(b.dataset.stage)));
 more?.addEventListener('click',()=>{
  if(!activeGrid)return;
  activeGrid.classList.toggle('expanded');
  syncMore();
 });
 show(stages.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.stage||'systems');
})(document);
