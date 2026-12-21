(function(){
  if (window.__ciwSitelockKilled) return;
  window.__ciwSitelockKilled = true;
  var bad = /poki\.com\/sitelock|poki-gdn\.com\/sitelock|poki\.com\/embed-error/i;
  // Block window.open
  var _open = window.open;
  window.open = function(url){ if (url && bad.test(String(url))) return null; return _open.apply(window, arguments); };
  // Block document.location/window.location assignments to sitelock
  try {
    var origAssign = window.location.assign && window.location.assign.bind(window.location);
    var origReplace = window.location.replace && window.location.replace.bind(window.location);
    if (origAssign) window.location.assign = function(u){ if (u && bad.test(String(u))) return; return origAssign(u); };
    if (origReplace) window.location.replace = function(u){ if (u && bad.test(String(u))) return; return origReplace(u); };
  } catch(e){}
  // Block top-level location.href setter via wrapping (some scripts do `top.location.href = '...'`)
  try {
    var _href = Object.getOwnPropertyDescriptor(window.Location.prototype, 'href');
    if (_href && _href.set) {
      Object.defineProperty(window.Location.prototype, 'href', {
        configurable: true, enumerable: true, get: _href.get,
        set: function(v){ if (v && bad.test(String(v))) return; return _href.set.call(this, v); }
      });
    }
  } catch(e){}
  // Stop submission of forms targeting sitelock
  document.addEventListener('submit', function(e){
    try { if (e.target && bad.test(String(e.target.action || ''))) e.preventDefault(); } catch(_){}
  }, true);
  // Final defensive: if at any point location is on sitelock URL, navigate back.
  try {
    setInterval(function(){
      try { if (bad.test(window.location.href)) window.history.back(); } catch(_){}
    }, 500);
  } catch(e){}
})();