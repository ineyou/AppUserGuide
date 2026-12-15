/* ===== Appユーザーガイド 共通ヘッダー =====
   各ページで下のように読み込む。
   <script src="(相対パス)js/nav.js"
           data-base="(相対パス)"
           data-current="(アプリid・任意)"
           data-icon="(アプリアイコンの相対パス・任意)">
   のように書いて閉じタグを続ける。
*/
(function () {
  var scriptEl = document.currentScript;
  var base = (scriptEl && scriptEl.getAttribute("data-base")) || "";
  var icon = scriptEl && scriptEl.getAttribute("data-icon");

  var header = document.createElement("header");
  header.className = "gh-header";

  if (icon) {
    var iconLink = document.createElement("a");
    iconLink.href = base + "index.html";
    var iconImg = document.createElement("img");
    iconImg.src = icon;
    iconImg.alt = "";
    iconImg.className = "gh-header-icon";
    iconLink.appendChild(iconImg);
    header.appendChild(iconLink);
  }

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
})();
