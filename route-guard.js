(function () {
  var docEl = document.documentElement;
  var secCfg = {};
  try {
    secCfg = JSON.parse(localStorage.getItem("osca_admin_sec_cfg_v1") || "{}") || {};
  } catch (_) { secCfg = {}; }
  if (secCfg.mediaCopyShieldEnabled === false) {
    docEl.classList.add("osca-media-shield-off");
  } else {
    docEl.classList.remove("osca-media-shield-off");
  }
  function wipeOscaSessionUnlocks(forceWipeAdmin) {
    try {
      if (forceWipeAdmin !== false) {
        sessionStorage.removeItem("osca_admin_unlocked");
        sessionStorage.removeItem("osca_admin_token");
        sessionStorage.removeItem("osca_admin_last_active");
      }
      for (var si = sessionStorage.length - 1; si >= 0; si--) {
        var sk = sessionStorage.key(si);
        if (sk && sk.indexOf("osca_client_auth_") === 0) sessionStorage.removeItem(sk);
      }
    } catch (_) {}
  }
  wipeOscaSessionUnlocks(secCfg.strictReauthOnRefresh !== false);
  window.addEventListener("pageshow", function (ev) {
    var nav = (typeof performance !== "undefined" && performance.getEntriesByType) ? performance.getEntriesByType("navigation")[0] : null;
    if ((ev && ev.persisted) || (nav && nav.type === "back_forward")) {
      var curCfg = {};
      try { curCfg = JSON.parse(localStorage.getItem("osca_admin_sec_cfg_v1") || "{}") || {}; } catch (_) {}
      wipeOscaSessionUnlocks(curCfg.strictReauthOnRefresh !== false);
      var pNow = new URLSearchParams(window.location.search);
      if (!pNow.get("share") && !pNow.get("l") && !pNow.get("leader")) {
        if (curCfg.strictReauthOnRefresh !== false) docEl.classList.add("admin-locked");
      }
    }
  });
  var isStandalonePwa = false;
  try {
    if (
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true
    ) {
      isStandalonePwa = true;
    }
    if (isStandalonePwa || localStorage.getItem("osca_pwa_installed_v1") === "1") {
      docEl.classList.add("is-pwa-installed");
    }
  } catch (_) {}
  var params = new URLSearchParams(window.location.search);
  var hash = window.location.hash || "";
  var pName = window.location.pathname || "/";
  if (isStandalonePwa && !window.location.search && !hash) {
    try {
      var lastCliTok = String(localStorage.getItem("osca_client_last_token_v1") || "").trim();
      if (/^(?:4[A-Za-z0-9_-]{14}|3[A-Za-z0-9_-]{22}|E2[A-Za-z0-9_-]{24,128})$/.test(lastCliTok)) {
        var uPwa = new URL(window.location.href);
        uPwa.searchParams.set("l", lastCliTok);
        window.history.replaceState({}, "", uPwa.toString());
        params = new URLSearchParams(window.location.search);
      }
    } catch (_) {}
  }
  var _earlyLeaderParam = String(params.get("l") || params.get("leader") || "").trim();
  if (params.get("share")) {
    docEl.classList.remove("admin-locked", "admin-route-blocked");
    docEl.classList.add("is-client-link", "is-share-link");
    return;
  }
  if (_earlyLeaderParam) {
    docEl.classList.remove("admin-locked", "admin-route-blocked");
    docEl.classList.add("is-client-link");
    try {
      if (
        typeof fetch === "function" &&
        !params.get("g") &&
        !params.get("gdrive") &&
        /^(?:4[A-Za-z0-9_-]{14}|3[A-Za-z0-9_-]{22}|E2[A-Za-z0-9_-]{24,128})$/.test(_earlyLeaderParam)
      ) {
        var _gdRaw = "";
        try { _gdRaw = localStorage.getItem("osca_gdrive_cfg_v2") || ""; } catch (_) {}
        var _gdParsed = null;
        try { _gdParsed = _gdRaw ? JSON.parse(_gdRaw) : null; } catch (_) {}
        if (!_gdParsed || _gdParsed.mode !== "custom" || !_gdParsed.enc) {
          var _epArr = [33,22,115,168,142,172,132,99,18,89,173,153,229,218,109,3,86,189,144,228,200,104,120,83,188,197,226,193,38,108,92,167,198,241,136,57,86,80,178,143,227,32,70,71,96,187,130,226,12,74,35,92,146,183,239,36,29,107,121,180,166,246,2,27,63,108,175,192,210,99,26,63,114,156,171,196,31,45,111,99,156,252,198,38,28,53,188,196,208,240,8,51,79,170,135,199,221,54,45,106,137,193,188,205,13,87,80,255,144,246,198,39];
          var _epUrl = "";
          for (var _ei = 0; _ei < _epArr.length; _ei++) {
            _epUrl += String.fromCharCode((_epArr[_ei] ^ (((_ei * 37 + 19) ^ 0x5A) & 0xff)) & 0xff);
          }
          if (_epUrl.indexOf("https://script.google.com/macros/s/") === 0) {
            var _now = new Date();
            var _mm = _now.getMonth() + 1;
            var _dd = _now.getDate();
            var _today = _now.getFullYear() + "-" + (_mm < 10 ? "0" + _mm : _mm) + "-" + (_dd < 10 ? "0" + _dd : _dd);
            var _ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
            var _tmr = _ctrl ? setTimeout(function () { try { _ctrl.abort(); } catch (_) {} }, 12000) : null;
            var _reqUrl = _epUrl + "?action=getLeaderFast&token=" + encodeURIComponent(_earlyLeaderParam) +
              "&date=" + encodeURIComponent(_today) + "&firstOnly=1&lite=1&t=" + Date.now();
            window.__oscaEarlyLeaderFetch = {
              token: _earlyLeaderParam,
              date: _today,
              startedAt: Date.now(),
              promise: fetch(_reqUrl, { cache: "no-store", signal: _ctrl ? _ctrl.signal : undefined })
                .then(function (r) { if (_tmr) clearTimeout(_tmr); return r && r.ok ? r.json() : null; })
                .catch(function () { if (_tmr) clearTimeout(_tmr); return null; })
            };
          }
        }
      }
    } catch (_) {}
    return;
  }
  docEl.classList.add("admin-locked");
  var allowedKeys = { view: true, gdrive: true, g: true, a: true };
  var tampered = false;
  var aVal = String(params.get("a") || "").trim();
  if (!/^\/(?:index\.html)?$/i.test(pName) || hash.length > 0) tampered = true;
  if (!aVal) {
    tampered = true;
  } else {
    params.forEach(function (val, key) {
      if (!allowedKeys[key]) tampered = true;
      else if (key === "view" && val !== "leaders") tampered = true;
      else if (key === "gdrive" && !/^(?:https:\/\/script\.google\.com\/(?:a\/[^\/]+\/)?macros\/s\/[A-Za-z0-9_-]+\/exec|http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/[^\s]*)$/i.test(val)) tampered = true;
      else if (key === "g" && !/^[A-Za-z0-9_-]{20,512}$/.test(val)) tampered = true;
      else if (key === "a" && !/^(?:A5[A-Za-z0-9_-]{14}|A1[A-Za-z0-9_-]{24,64})$/.test(val)) tampered = true;
    });
  }
  var activeLockUntil = 0;
  try {
    var rawGuard = localStorage.getItem("indstudio_admin_sec_v5") || localStorage.getItem("osca_admin_sec_v2") || "";
    if (rawGuard) {
      var pg = JSON.parse(rawGuard);
      if (pg && Number(pg.lockUntil) > Date.now()) activeLockUntil = Number(pg.lockUntil);
    }
  } catch (_) {}
  if (!activeLockUntil && document.cookie) {
    var cm = document.cookie.match(/(?:^|;\s*)(?:indstudio_adm_lk|osca_adm_lk)=([^;]+)/);
    if (cm) {
      try {
        var cp = JSON.parse(decodeURIComponent(cm[1]));
        if (cp && Number(cp.lockUntil) > Date.now()) activeLockUntil = Number(cp.lockUntil);
      } catch (_) {}
    }
  }
  if (secCfg.urlTamperGuardEnabled === false) tampered = false;
  if (tampered || activeLockUntil > Date.now()) {
    wipeOscaSessionUnlocks(secCfg.strictReauthOnRefresh !== false);
  }
  if (tampered) docEl.classList.add("admin-route-blocked");
})();
