(function setupChapterMenu(doc, win, labels){
  const panels=[...doc.querySelectorAll('.panel')], tiles=[...doc.querySelectorAll('.rpg-entry')], ticks=[...doc.querySelectorAll('.rpg-status i')], view=doc.querySelector('.content-window'), title=doc.getElementById('window-name'), counter=doc.getElementById('rpg-counter');
  if(!view||!title||!counter||!tiles.length)return;
  function open(id, scroll=true){
    const i=tiles.findIndex(t=>t.dataset.target===id);if(i<0||!labels[id])return;
    panels.forEach(p=>p.classList.toggle('active',p.id===id));
    tiles.forEach((t,j)=>t.setAttribute('aria-pressed',String(j===i)));
    ticks.forEach((t,j)=>t.classList.toggle('active',j===i));
    title.textContent=labels[id];counter.textContent=String(i+1).padStart(2,'0')+' / '+String(tiles.length).padStart(2,'0');
    view.scrollTop=0;
    if(scroll&&win.innerWidth<901)view.scrollIntoView({behavior:win.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
  tiles.forEach((t,i)=>{t.addEventListener('click',()=>open(t.dataset.target));t.addEventListener('keydown',e=>{
    if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?tiles.length-1:(i+(e.key==='ArrowUp'?-1:1)+tiles.length)%tiles.length;tiles[n].focus();
  })});
  doc.querySelectorAll('[data-chapter-jump]').forEach(link => {
    link.addEventListener('click', () => {
      const destination = link.dataset.chapterJump;
      if (!tiles.some(tile => tile.dataset.target === destination)) return;
      open(destination);
      if (destination === 'lifestyle' && link.dataset.openInterest === 'home') {
        const home = doc.querySelector('.interest[data-interest="home"]');
        if (home) home.open = true;
      }
      if (destination === 'works' && link.dataset.openWorkIndex !== undefined) {
        const thumb = [...doc.querySelectorAll('[data-gallery-index]')]
          .find(button => button.dataset.galleryIndex === link.dataset.openWorkIndex);
        if (thumb) thumb.click();
      }
    });
  });
  open(tiles.find(t=>t.getAttribute('aria-pressed')==='true')?.dataset.target||tiles[0].dataset.target,false);
})(document,window,{"about":"01 / ABOUT ME","ai":"02 / AI LAB","works":"03 / MY WORKS","lifestyle":"04 / LIFESTYLE","travel":"05 / TRAVEL LOG","curiosity":"06 / CURIOSITY"});
