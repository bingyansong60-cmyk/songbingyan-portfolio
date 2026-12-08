(() => {
  const main = document.querySelector('.case-2026-document');
  bindArtworkZoom(main);
  const top = document.querySelector('.portfolio-back-top');
  const syncTop = () => { top.hidden = window.scrollY <= 0; };
  window.addEventListener('scroll', syncTop, {passive:true});
  window.addEventListener('pageshow', syncTop);
  syncTop();
  top.addEventListener('click', () => {
    main.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
})();
