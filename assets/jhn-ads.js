/* Places the gedoleitorah.com advertisement on jewishhome.news: on the home page and in articles.
   Each advertisement is a frame showing gedoleitorah.com/en/stone/, where the stone turns.
   Nothing here is named "ad" where a browser can see it (the frame's address, the boxes' names): advertisement
   blockers refuse frames and hide boxes by such names.
   To take the advertisements down, remove the line that loads this file from the theme's "Top Site" script box. */
(function () {
  "use strict";
  if (window.__gtAds) return; window.__gtAds = true;
  var SRC = "https://gedoleitorah.com/en/stone/";
  var css = ".gt-stone{clear:both;box-sizing:border-box;flex:0 0 auto;width:100%;margin:30px auto;line-height:0}" +
    ".gt-stone iframe{display:block;width:100%;height:100%;border:0;border-radius:3px}" +
    ".gt-stone-band{height:260px;max-width:860px}" +
    ".gt-stone-wide{height:260px;max-width:1240px;width:calc(100% - 40px)}" +
    ".gt-stone-tall{height:590px;max-width:340px;margin:26px auto}" +
    "@media (max-width:640px){.gt-stone-band,.gt-stone-wide{height:430px;max-width:400px;width:100%}}";
  function ad(kind) {
    var d = document.createElement("div"); d.className = "gt-stone gt-stone-" + kind;
    var f = document.createElement("iframe");
    f.src = SRC + (kind === "tall" ? "" : "?f=band");
    f.title = "Torah Leaders on the Questions of the Hour: gedoleitorah.com";
    f.loading = "lazy"; f.setAttribute("scrolling", "no");
    d.appendChild(f); return d;
  }
  function after(el, node) { if (el && el.parentNode) { el.parentNode.insertBefore(node, el.nextSibling); return true; } return false; }
  function before(el, node) { if (el && el.parentNode) { el.parentNode.insertBefore(node, el); return true; } return false; }
  function place() {
    if (document.querySelector(".gt-stone")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.body, book = document.querySelector("a.ufz-v");
    if (b.classList.contains("home")) {
      // 1. under the lead stories; 2. above "More Stories"
      var lead = book && book.closest("section.elementor-top-section");
      if (!lead) lead = document.querySelectorAll("section.elementor-top-section")[2];
      after(lead, ad("wide"));
      var more = null, hs = document.querySelectorAll(".elementor-widget-heading, .elementor-widget .heading-title, .elementor-heading-title, .block-h");
      for (var i = 0; i < hs.length; i++) if (/^\s*More Stories\s*$/i.test(hs[i].textContent)) { more = hs[i].closest(".elementor-widget") || hs[i]; break; }
      if (more) before(more, ad("band"));
    } else if (b.classList.contains("single-post")) {
      var c = document.querySelector(".entry-content");
      if (c) {
        var ps = []; for (var k = 0; k < c.children.length; k++) if (c.children[k].tagName === "P") ps.push(c.children[k]);
        // in the article, when it is long enough: from the fourth paragraph on, at the first section break (just above
        // a heading); when there is no heading nearby, between two plain paragraphs. Never before a quotation, a picture
        // or a list, and never after a line that introduces one.
        if (ps.length >= 8) {
          var spot = null, j, p, n;
          for (j = 3; j < ps.length - 3 && j < 10; j++) { p = ps[j]; n = p.nextElementSibling; if (n && /^H[1-6]$/.test(n.tagName)) { spot = p; break; } }
          if (!spot) for (j = 3; j < ps.length - 3 && j < 12; j++) { p = ps[j]; n = p.nextElementSibling; if (n && n.tagName === "P" && !/[:：]\s*$/.test(p.textContent)) { spot = p; break; } }
          if (spot) after(spot, ad("band"));
        }
        // at the end of the article
        c.appendChild(ad("band"));
      }
      // in the side column, under the book
      var w = book && book.closest(".elementor-widget"); if (w) after(w, ad("tall"));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
})();
