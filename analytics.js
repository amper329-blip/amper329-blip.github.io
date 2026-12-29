// Google Analytics, loaded only after the visitor clicks "Accept".
(function () {
  var GA_ID = "G-BLX8SREB85";
  var KEY = "analytics-consent";

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }

  function showBanner() {
    var bar = document.createElement("div");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie choice");
    bar.style.cssText =
      "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;" +
      "background:#1c2140;color:#ffffff;border-radius:12px;padding:14px 16px;box-shadow:0 8px 24px rgba(0,0,0,.25);" +
      "font:15px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center";
    var text = document.createElement("p");
    text.style.cssText = "margin:0;flex:1 1 260px";
    text.textContent = "Can I use cookies (Google Analytics) to count how many people visit this site? Nothing else is tracked.";
    var btns = document.createElement("div");
    btns.style.cssText = "display:flex;gap:8px";
    function button(label, primary) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText =
        "font:inherit;font-weight:600;cursor:pointer;border-radius:8px;padding:7px 16px;" +
        (primary ? "background:#ffffff;color:#1c2140;border:1px solid #ffffff" : "background:transparent;color:#ffffff;border:1px solid rgba(255,255,255,.6)");
      return b;
    }
    var yes = button("Accept", true), no = button("Decline", false);
    yes.onclick = function () { setChoice("granted"); bar.remove(); loadAnalytics(); };
    no.onclick = function () { setChoice("denied"); bar.remove(); };
    btns.appendChild(no); btns.appendChild(yes);
    bar.appendChild(text); bar.appendChild(btns);
    document.body.appendChild(bar);
  }

  var choice = getChoice();
  if (choice === "granted") loadAnalytics();
  else if (choice !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showBanner);
    else showBanner();
  }
})();
