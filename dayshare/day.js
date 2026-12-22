/* The day card (/s/<token>): today's report from a phone's browser — no app, no sign-in.
   Everything typed is kept on the phone until it is sent, so weak signal loses nothing. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var token = app.getAttribute("data-token");
  var KEY = "bricks_day_" + token;
  var D = null, W = {};
  var state = { present: {}, labour: {}, steps: {}, work: "", issues: "", received: [], used: [], photos: [] };

  function t(s) { return (W && W[s]) || s; }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "on") for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ date: D && D.date, s: state })); } catch (e) { /* full: keep going */ } }
  function restore() {
    try {
      var x = JSON.parse(localStorage.getItem(KEY) || "null");
      if (x && x.date === D.date && x.s) { state = x.s; return true; }
    } catch (e) { /* ignore */ }
    return false;
  }

  function prefill() {
    (D.crew || []).forEach(function (w) { if (w.last) state.present[w.id] = true; });
    (D.last_labour || []).forEach(function (l) { state.labour[l.trade] = l.count; });
  }

  function render() {
    app.textContent = "";
    app.appendChild(el("header", { "class": "head" }, [
      el("div", { "class": "site", text: D.site }),
      el("h1", { text: t("Today's report") }),
      el("div", { "class": "swoosh" }),
      el("div", { "class": "sub", text: D.to_name + " · " + D.date + (D.stage ? " · " + D.stage.name : "") }),
      D.already_sent ? el("p", { "class": "note", text: t("Your report for today was already sent. Sending again replaces it.") }) : null,
    ]));

    // who came
    var who = el("section", { "class": "card" }, [el("h2", { text: t("Who came today") })]);
    if ((D.crew || []).length) {
      var chips = el("div", { "class": "chips" });
      D.crew.forEach(function (w) {
        var on = !!state.present[w.id];
        chips.appendChild(el("button", { "class": "chip" + (on ? " on" : ""), type: "button", "aria-pressed": on ? "true" : "false",
          on: { click: function () { state.present[w.id] = !state.present[w.id]; save(); render(); } } },
          [w.name, el("small", { text: w.trade || "" })]));
      });
      who.appendChild(chips);
    }
    var counters = el("div", { "class": "counters" });
    D.trades.forEach(function (tr) {
      var n = state.labour[tr.key] || 0;
      counters.appendChild(el("div", { "class": "counter" + (n ? " has" : "") }, [
        el("span", { "class": "name", text: tr.label }),
        el("span", { "class": "n" }, [
          el("button", { type: "button", "aria-label": "−", on: { click: function () { state.labour[tr.key] = Math.max(0, (state.labour[tr.key] || 0) - 1); save(); render(); } } }, ["−"]),
          el("output", { text: String(n) }),
          el("button", { type: "button", "aria-label": "+", on: { click: function () { state.labour[tr.key] = (state.labour[tr.key] || 0) + 1; save(); render(); } } }, ["+"]),
        ]),
      ]));
    });
    who.appendChild(counters);
    if ((D.last_labour || []).length) {
      who.appendChild(el("button", { "class": "link", type: "button", on: { click: function () { state.labour = {}; D.last_labour.forEach(function (l) { state.labour[l.trade] = l.count; }); save(); render(); } } }, [t("Same as yesterday")]));
    }
    app.appendChild(who);

    // steps
    if ((D.steps || []).length) {
      var st = el("section", { "class": "card" }, [el("h2", { text: t("Steps done today") })]);
      D.steps.forEach(function (s) {
        var box = el("input", { type: "checkbox", on: { change: function (e) { state.steps[s.key] = e.target.checked; save(); } } });
        box.checked = !!state.steps[s.key];
        st.appendChild(el("label", { "class": "check" }, [box, s.title]));
      });
      app.appendChild(st);
    }

    // work done
    var wd = el("textarea", { placeholder: t("e.g. Shuttering finished, steel started on the east side"), on: { input: function (e) { state.work = e.target.value; save(); } } });
    wd.value = state.work;
    app.appendChild(el("section", { "class": "card" }, [
      el("h2", { text: t("What got done") }),
      el("p", { "class": "hint", text: t("Tap the mic on your keyboard to speak it") }),
      wd,
    ]));

    // material
    app.appendChild(materialCard("received", t("Material that came")));
    app.appendChild(materialCard("used", t("Material used")));

    // issues
    var is = el("textarea", { on: { input: function (e) { state.issues = e.target.value; save(); } } });
    is.value = state.issues;
    app.appendChild(el("section", { "class": "card" }, [el("h2", { text: t("Anything stuck or a problem?") }), is]));

    // photos
    var grid = el("div", { "class": "photos" });
    state.photos.forEach(function (p) { grid.appendChild(el("img", { src: p, alt: "" })); });
    if (state.photos.length < 4) {
      var input = el("input", { type: "file", accept: "image/*", capture: "environment", on: { change: function (e) { addPhotos(e.target.files); } } });
      grid.appendChild(el("label", { "aria-label": t("Add photo") }, ["+", input]));
    }
    app.appendChild(el("section", { "class": "card" }, [el("h2", { text: t("Photos") }), grid]));

    var btn = el("button", { type: "button", id: "send", on: { click: send } }, [t("Send today's report")]);
    app.appendChild(el("div", { "class": "send" }, [btn, el("p", { "class": "msg", id: "msg" })]));
  }

  function materialCard(kind, title) {
    var card = el("section", { "class": "card" }, [el("h2", { text: title })]);
    state[kind].forEach(function (row, i) {
      var sel = el("select", { on: { change: function (e) { var m = D.materials[Number(e.target.value)]; state[kind][i] = { material: m.material, label: m.label, unit: m.unit, qty: row.qty }; save(); } } });
      D.materials.forEach(function (m, j) {
        var o = el("option", { value: String(j), text: m.label + (m.unit ? " (" + m.unit + ")" : "") });
        if (m.material === row.material) o.selected = true;
        sel.appendChild(o);
      });
      var q = el("input", { type: "number", inputmode: "decimal", min: "0", placeholder: t("qty"), on: { input: function (e) { state[kind][i].qty = e.target.value; save(); } } });
      q.value = row.qty || "";
      card.appendChild(el("div", { "class": "row" }, [sel, q]));
    });
    if ((D.materials || []).length) {
      card.appendChild(el("button", { "class": "add", type: "button", on: { click: function () { var m = D.materials[0]; state[kind].push({ material: m.material, label: m.label, unit: m.unit, qty: "" }); save(); render(); } } }, ["+ " + t("Add")]));
    }
    return card;
  }

  // shrink a photo on the phone before sending: long side 1280 px, JPEG
  function addPhotos(files) {
    Array.prototype.slice.call(files || [], 0, 4 - state.photos.length).forEach(function (f) {
      var img = new Image();
      var url = URL.createObjectURL(f);
      img.onload = function () {
        var s = Math.min(1, 1280 / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        state.photos.push(c.toDataURL("image/jpeg", 0.72));
        save(); render();
      };
      img.src = url;
    });
  }

  function send() {
    var btn = document.getElementById("send"), msg = document.getElementById("msg");
    btn.disabled = true; btn.textContent = t("Sending…"); msg.textContent = ""; msg.className = "msg";
    var labour = Object.keys(state.labour).filter(function (k) { return state.labour[k] > 0; }).map(function (k) { return { trade: k, count: state.labour[k] }; });
    var body = {
      labour: labour,
      present: Object.keys(state.present).filter(function (k) { return state.present[k]; }),
      steps: Object.keys(state.steps).filter(function (k) { return state.steps[k]; }),
      work_done: state.work, issues: state.issues,
      received: state.received, used: state.used, photos: state.photos,
    };
    fetch("/s/" + encodeURIComponent(token) + "/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) throw new Error((x.j && x.j.message) || "");
        try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
        app.textContent = "";
        app.appendChild(el("div", { "class": "done" }, [el("div", { "class": "tick", text: "✓" }), el("h1", { text: t("Sent. The builder will check it.") })]));
      })
      .catch(function (e) {
        btn.disabled = false; btn.textContent = t("Send today's report");
        msg.className = "msg bad";
        msg.textContent = (e && e.message) || t("Could not send — check the signal and press send again.");
      });
  }

  fetch("/s/" + encodeURIComponent(token) + "/data.json")
    .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (x) {
      if (!x.ok) throw new Error((x.j && x.j.message) || "");
      D = x.j.data; W = D.words || {};
      if (!restore()) prefill();
      render();
    })
    .catch(function () {
      app.textContent = "";
      app.appendChild(el("main", { "class": "closed" }, [el("h1", { text: t("This link is no longer active. Ask your builder for a new one.") })]));
    });
})();
