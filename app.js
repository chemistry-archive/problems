(function () {
  "use strict";

  var FIELDS = ["理論", "有機", "高分子"];
  var MODES = [
    { value: "inline", label: "サイト内" },
    { value: "newtab", label: "新しいタブ" }
  ];
  var MODE_KEY = "chem-db-open-mode";

  var problems = Array.isArray(window.PROBLEMS) ? window.PROBLEMS : [];
  var state = { field: "all", mode: loadMode() };

  var els = {
    fieldFilter: document.getElementById("field-filter"),
    openMode: document.getElementById("open-mode"),
    count: document.getElementById("count"),
    list: document.getElementById("list"),
    empty: document.getElementById("empty"),
    viewer: document.getElementById("viewer"),
    viewerTitle: document.getElementById("viewer-title"),
    viewerFrame: document.getElementById("viewer-frame"),
    viewerNewtab: document.getElementById("viewer-newtab"),
    viewerClose: document.getElementById("viewer-close")
  };

  function loadMode() {
    try {
      var saved = localStorage.getItem(MODE_KEY);
      if (saved === "inline" || saved === "newtab") return saved;
    } catch (e) { /* 保存できない環境では既定値を使う */ }
    return "inline";
  }

  function saveMode(value) {
    try { localStorage.setItem(MODE_KEY, value); } catch (e) { /* 無視 */ }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeChip(label, pressed, onClick) {
    var b = el("button", "chip", label);
    b.type = "button";
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    b.addEventListener("click", onClick);
    return b;
  }

  function renderControls() {
    els.fieldFilter.textContent = "";
    var items = [{ value: "all", label: "すべて" }].concat(
      FIELDS.map(function (f) { return { value: f, label: f }; })
    );
    items.forEach(function (it) {
      els.fieldFilter.appendChild(
        makeChip(it.label, state.field === it.value, function () {
          state.field = it.value;
          renderControls();
          renderList();
        })
      );
    });

    els.openMode.textContent = "";
    MODES.forEach(function (m) {
      els.openMode.appendChild(
        makeChip(m.label, state.mode === m.value, function () {
          state.mode = m.value;
          saveMode(m.value);
          renderControls();
        })
      );
    });
  }

  function makeStars(n) {
    var level = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
    var wrap = el("span", "stars");
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", "難易度 5段階中 " + level);
    for (var i = 1; i <= 5; i++) {
      wrap.appendChild(el("span", i <= level ? "on" : "off", i <= level ? "★" : "☆"));
    }
    return wrap;
  }

  // PDFを開く。設定が「サイト内」ならダイアログ、「新しいタブ」なら別タブ
  function openPdf(path, title) {
    var url = encodeURI(path);
    if (state.mode === "newtab") {
      window.open(url, "_blank", "noopener");
      return;
    }
    els.viewerTitle.textContent = title;
    els.viewerNewtab.href = url;
    els.viewerFrame.src = url;
    els.viewer.showModal();
  }

  function closeViewer() {
    els.viewer.close();
  }

  function makePdfButton(label, path, title, secondary) {
    if (!path) {
      var off = el("button", "btn", label + "：準備中");
      off.type = "button";
      off.disabled = true;
      return off;
    }
    var b = el("button", secondary ? "btn secondary" : "btn", label);
    b.type = "button";
    b.addEventListener("click", function () { openPdf(path, title + "（" + label + "）"); });
    return b;
  }

  function renderList() {
    var shown = problems.filter(function (p) {
      return state.field === "all" || p.field === state.field;
    });

    els.list.textContent = "";
    shown.forEach(function (p) {
      var li = el("li", "card");

      var info = el("div", "card-info");
      info.appendChild(el("h2", "card-title", p.title));
      var meta = el("div", "meta");
      var badge = el("span", "badge", p.field);
      badge.setAttribute("data-field", p.field);
      meta.appendChild(badge);
      meta.appendChild(makeStars(p.difficulty));
      info.appendChild(meta);

      var actions = el("div", "card-actions");
      actions.appendChild(makePdfButton("問題", p.problemPdf, p.title, false));
      actions.appendChild(makePdfButton("解答", p.answerPdf, p.title, true));

      li.appendChild(info);
      li.appendChild(actions);
      els.list.appendChild(li);
    });

    els.count.textContent = shown.length + "問を表示中";
    els.empty.hidden = shown.length !== 0;
  }

  // データの書き間違いに気づけるよう、コンソールに警告を出す
  function checkData() {
    problems.forEach(function (p, i) {
      var name = "problems.js の " + (i + 1) + "問目";
      if (FIELDS.indexOf(p.field) === -1) {
        console.warn(name + ": 分野「" + p.field + "」は「理論」「有機」「高分子」のどれでもありません");
      }
      if (!(p.difficulty >= 1 && p.difficulty <= 5)) {
        console.warn(name + ": 難易度は1〜5の整数にしてください");
      }
      if (!p.problemPdf) {
        console.warn(name + ": 問題PDFのパスがありません");
      }
    });
  }

  els.viewerClose.addEventListener("click", closeViewer);
  els.viewer.addEventListener("click", function (e) {
    if (e.target === els.viewer) closeViewer(); // 枠の外をクリックで閉じる
  });
  els.viewer.addEventListener("close", function () {
    els.viewerFrame.src = "about:blank";
  });

  checkData();
  renderControls();
  renderList();
})();
