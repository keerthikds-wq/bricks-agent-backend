// The 3D house, full screen in any browser (GET /d/:token/3d): fetch the house, hand it
// to the viewer in the frame (this site's own page) once it is ready. The viewer itself
// never fetches anything.
(function () {
  "use strict";
  var frame = document.getElementById("v");
  var err = document.getElementById("err");
  function fail() { err.hidden = false; }
  function hand(scene) {
    var tries = 0;
    (function wait() {
      var api = frame.contentWindow && frame.contentWindow.bricks3d;
      if (api && typeof api.load === "function") {
        api.load(scene, { title: frame.dataset.title || "" });
        // keys (W A S D, 1–4, T for the tour) go to the house straight away on a computer
        try { frame.focus(); frame.contentWindow.focus(); } catch (_) { /* fine */ }
        return;
      }
      if (tries++ < 200) setTimeout(wait, 100); else fail();
    })();
  }
  fetch(frame.dataset.scene, { credentials: "omit" })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(hand)
    .catch(fail);
})();
