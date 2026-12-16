/* Single light theme by design (remake 2026-12-16): no dark-mode option.
   Clear any legacy saved preference so returning visitors get the new theme. */
(function(){try{localStorage.removeItem('theme');localStorage.removeItem('moavia-theme');}catch(e){}
document.documentElement.removeAttribute('data-theme');})();
