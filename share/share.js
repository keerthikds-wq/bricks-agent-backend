// Design Room: the floor tabs, and the 3D house — loaded only when asked for
// (it is a megabyte on a phone's data), opened full screen, closed with back.
(function () {
  "use strict";

  // floor plan tabs
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      var box = b.closest(".block");
      box.querySelectorAll(".tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      box.querySelectorAll(".plan").forEach(function (f) { f.classList.toggle("on", f.id === b.dataset.tab); });
    });
  });

  var stage = document.querySelector(".stage");
  if (!stage) return;
  var play = stage.querySelector(".play");
  var frame = null, scene = null;

  function grow(on) {
    stage.classList.toggle("full", on);
    document.body.classList.toggle("locked", on);
    if (on) history.pushState({ house: 1 }, "");
  }
  window.addEventListener("popstate", function () { if (stage.classList.contains("full")) { stage.classList.remove("full"); document.body.classList.remove("locked"); } });

  function hand() {
    // the viewer is this site's own page in the frame: hand it the house when it is ready
    var tries = 0;
    (function wait() {
      var api = frame && frame.contentWindow && frame.contentWindow.bricks3d;
      if (api && typeof api.load === "function" && scene) { api.load(scene, { title: stage.dataset.title || "" }); return; }
      if (tries++ < 100) setTimeout(wait, 150);
    })();
  }

  play.addEventListener("click", function () {
    play.querySelector("b").textContent = "…";
    fetch(stage.dataset.scene, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    }).then(function (s) {
      scene = s;
      frame = document.createElement("iframe");
      frame.title = "3D house";
      frame.allow = "fullscreen";
      frame.src = "/viewer3d/?shared";
      frame.addEventListener("load", hand);
      stage.appendChild(frame);
      play.remove();
      var img = stage.querySelector("img");
      if (img) img.remove();
      stage.classList.add("on");
      var g = document.createElement("button");
      g.className = "grow"; g.type = "button"; g.textContent = "Full screen";
      g.addEventListener("click", function () { grow(true); });
      var c = document.createElement("button");
      c.className = "close"; c.type = "button"; c.setAttribute("aria-label", "Close"); c.textContent = "×";
      c.addEventListener("click", function () { history.back(); });
      stage.append(g, c);
    }).catch(function () {
      play.querySelector("b").textContent = "Couldn't open the 3D house — try again";
    });
  });
})();
