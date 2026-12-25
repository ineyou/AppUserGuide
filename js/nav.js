/* ===== Appユーザーガイド 共通ヘッダー =====
   各ページで下のように読み込む。
   <script src="(相対パス)js/nav.js"
           data-base="(相対パス)"
           data-current="(アプリid・任意)"
           data-icon="(アプリアイコンの相対パス・任意)">
   のように書いて閉じタグを続ける。

   各ページの<head>には、更新チェック用に
   <meta name="gh-build" content="(ビルド日時などの一意な文字列)">
   を入れておく。中身を更新してpushするときは、このcontentの値も
   新しくすることで、更新チェックが効くようになる。
*/
(function () {
  var scriptEl = document.currentScript;
  var base = (scriptEl && scriptEl.getAttribute("data-base")) || "";
  var icon = scriptEl && scriptEl.getAttribute("data-icon");

  var header = document.createElement("header");
  header.className = "gh-header";

  var left = document.createElement("div");
  left.className = "gh-header-left";
  header.appendChild(left);

  if (icon) {
    var iconLink = document.createElement("a");
    iconLink.href = base + "index.html";
    var iconImg = document.createElement("img");
    iconImg.src = icon;
    iconImg.alt = "";
    iconImg.className = "gh-header-icon";
    iconLink.appendChild(iconImg);
    left.appendChild(iconLink);
  }

  var refreshBtn = document.createElement("button");
  refreshBtn.type = "button";
  refreshBtn.className = "gh-header-refresh";
  refreshBtn.setAttribute("aria-label", "最新の内容に更新");
  refreshBtn.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' +
    '<path fill="currentColor" d="M17.65 6.35A7.95 7.95 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>' +
    '</svg>';
  left.appendChild(refreshBtn);

  var title = document.createElement("div");
  title.className = "gh-header-title";
  title.innerHTML = '<a href="' + base + 'index.html">Appユーザーガイド</a>';
  header.appendChild(title);

  var menuBtn = document.createElement("button");
  menuBtn.className = "gh-header-menu";
  menuBtn.setAttribute("aria-label", "メニューを開く");
  menuBtn.style.border = "none";
  menuBtn.style.background = "none";
  menuBtn.appendChild(document.createElement("span"));
  menuBtn.appendChild(document.createElement("span"));
  menuBtn.appendChild(document.createElement("span"));
  header.appendChild(menuBtn);

  document.body.insertBefore(header, document.body.firstChild);

  /* ---- ドロワーメニュー：ハンバーガーで開く、中身はページごとの目次 ---- */
  var overlay = document.createElement("div");
  overlay.className = "gh-drawer-overlay";

  var drawer = document.createElement("div");
  drawer.className = "gh-drawer";

  var drawerClose = document.createElement("button");
  drawerClose.type = "button";
  drawerClose.className = "gh-drawer-close";
  drawerClose.setAttribute("aria-label", "メニューを閉じる");
  drawerClose.innerHTML = "&times;";
  drawer.appendChild(drawerClose);

  var drawerBody = document.createElement("div");
  drawerBody.className = "gh-drawer-body";
  drawer.appendChild(drawerBody);

  var tocTemplate = document.getElementById("gh-page-toc");
  if (tocTemplate && "content" in tocTemplate) {
    drawerBody.appendChild(tocTemplate.content.cloneNode(true));
  } else {
    var tocEmpty = document.createElement("p");
    tocEmpty.className = "gh-drawer-empty";
    tocEmpty.textContent = "このページの目次はありません。";
    drawerBody.appendChild(tocEmpty);
  }

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  function openDrawer() {
    overlay.classList.add("gh-open");
    drawer.classList.add("gh-open");
    document.body.classList.add("gh-drawer-locked");
  }
  function closeDrawer() {
    overlay.classList.remove("gh-open");
    drawer.classList.remove("gh-open");
    document.body.classList.remove("gh-drawer-locked");
  }

  menuBtn.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });
  // 目次のリンクをタップしたら、ジャンプと同時にドロワーを閉じる
  drawerBody.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (a) closeDrawer();
  });

  /* ---- 紹介画像：押すと大きく表示。横にスワイプで次の画像、押すと閉じる ---- */
  document.addEventListener("click", function (e) {
    var shot = e.target.closest ? e.target.closest(".gh-shot") : null;
    if (!shot) return;
    var shots = Array.prototype.slice.call(shot.parentNode.querySelectorAll(".gh-shot"));
    var viewer = document.createElement("div");
    viewer.className = "gh-viewer";
    viewer.setAttribute("role", "dialog");
    viewer.setAttribute("aria-label", "画像を大きく表示");
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "gh-viewer-close";
    closeBtn.setAttribute("aria-label", "閉じる");
    closeBtn.innerHTML = "&times;";
    var row = document.createElement("div");
    row.className = "gh-viewer-row";
    shots.forEach(function (s) {
      var src = s.querySelector("img");
      var item = document.createElement("div");
      item.className = "gh-viewer-item";
      var img = document.createElement("img");
      img.loading = "lazy";
      img.src = src.getAttribute("data-full") || src.src;
      img.alt = src.alt;
      item.appendChild(img);
      row.appendChild(item);
    });
    viewer.appendChild(closeBtn);
    viewer.appendChild(row);
    document.body.appendChild(viewer);
    document.body.classList.add("gh-drawer-locked");
    row.scrollLeft = row.clientWidth * shots.indexOf(shot);
    closeBtn.focus({ preventScroll: true });

    function onKey(ev) {
      if (ev.key === "Escape") close();
      if (ev.key === "ArrowRight") row.scrollBy({ left: row.clientWidth, behavior: "smooth" });
      if (ev.key === "ArrowLeft") row.scrollBy({ left: -row.clientWidth, behavior: "smooth" });
    }
    function close() {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("gh-drawer-locked");
      document.body.removeChild(viewer);
      shot.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", onKey);
    viewer.addEventListener("click", close);
  });

  /* ---- 更新チェック：サーバー上のこのページを取り直して、
     gh-buildの値が変わっていたら更新があったとみなす ---- */
  var buildMeta = document.querySelector('meta[name="gh-build"]');
  var currentBuild = buildMeta && buildMeta.getAttribute("content");
  var checking = false;

  var MIN_SPIN = 800;      // 通信が一瞬で終わっても、回っているのが見えるようにする（ミリ秒）
  var spinStart = 0;

  function startSpin() {
    if (!spinStart) spinStart = Date.now();
    refreshBtn.classList.add("gh-spin");
  }
  // 最低 MIN_SPIN は回してから、next を実行する
  function afterSpin(next) {
    if (!spinStart) { next(); return; }
    setTimeout(next, Math.max(0, MIN_SPIN - (Date.now() - spinStart)));
  }
  function stopSpin() {
    spinStart = 0;
    refreshBtn.classList.remove("gh-spin");
  }

  function checkForUpdate(manual) {
    if (!currentBuild) return;
    if (manual) startSpin();   // 自動チェックの通信中に押されたときも回す
    if (checking) return;
    checking = true;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(location.href, { cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var m = html.match(/<meta\s+name=["']gh-build["']\s+content=["']([^"']*)["']/i);
        return !!(m && m[1] && m[1] !== currentBuild);
      })
      .catch(function () { return false; })
      .then(function (updated) {
        clearTimeout(timer);
        if (updated) {
          startSpin();         // 読み込み直しが終わるまで回し続ける
          afterSpin(function () { location.reload(); });
          return;
        }
        checking = false;
        afterSpin(function () { if (!checking) stopSpin(); });
      });
  }

  refreshBtn.addEventListener("click", function () {
    checkForUpdate(true);
  });

  // ページを開いてしばらくしてから1回、その後も定期的に確認する
  setTimeout(function () { checkForUpdate(false); }, 3000);
  setInterval(function () {
    if (document.visibilityState === "visible") checkForUpdate(false);
  }, 60000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") checkForUpdate(false);
  });
})();
