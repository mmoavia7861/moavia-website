/* Dark-mode toggle removed in the 2026-12-16 remake. This file stays as a
   no-op so older cached pages referencing it do not break, and it removes
   any legacy toggle button injected by a cached script. */
(function(){document.documentElement.removeAttribute('data-theme');
document.querySelectorAll('[data-theme-toggle],.theme-toggle,#theme-btn').forEach(function(el){el.remove();});})();
