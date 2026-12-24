/* 피클웍스 1호 랜딩페이지 스크립트
 * - 외부 요청·추적 없음. 체크리스트 상태는 브라우저 localStorage에만 저장됩니다.
 */
(function () {
  "use strict";

  /* ── 1. 결제 버튼: config.js의 CHECKOUT_URLS 값에 따라 상태 결정 ── */
  function isSafeUrl(value) {
    return typeof value === "string" && /^https:\/\/[^\s]+$/i.test(value.trim());
  }

  var urls = window.CHECKOUT_URLS || {};

  document.querySelectorAll("[data-checkout]").forEach(function (el) {
    var key = el.getAttribute("data-checkout");
    var price = el.getAttribute("data-price") || "";
    var url = typeof urls[key] === "string" ? urls[key].trim() : "";
    var note = document.querySelector('[data-buy-note="' + key + '"]');

    if (isSafeUrl(url)) {
      el.classList.remove("is-pending");
      el.removeAttribute("aria-disabled");
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.textContent = "구매하기 · " + price;
      if (note) {
        note.textContent =
          "결제는 판매처 페이지에서 진행됩니다. 구매 전에 미리보기와 아래 구매 전 안내를 확인해 주세요.";
        note.classList.add("is-ready");
      }
    } else {
      el.classList.add("is-pending");
      el.setAttribute("aria-disabled", "true");
      el.href = "#notice";
      el.textContent = "오픈 준비 중 · 곧 구매 링크 공개";
    }
  });

  /* ── 2. 무료 맛보기 체크리스트 (localStorage 자동 저장) ── */
  var STORAGE_KEYS = {
    budget: "pickleworks.trial.fixedcost.v1",
    moving: "pickleworks.trial.moving.v1"
  };

  function readStore(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  ["budget", "moving"].forEach(function (kind) {
    var key = STORAGE_KEYS[kind];
    var boxes = Array.prototype.slice.call(
      document.querySelectorAll('input[type="checkbox"][data-trial="' + kind + '"]')
    );
    if (!boxes.length) return;

    var total = boxes.length;
    var bar = document.querySelector('[data-progress="' + kind + '"]');
    var count = document.querySelector('[data-count="' + kind + '"]');
    var doneMsg = document.querySelector('[data-done="' + kind + '"]');
    var resetBtn = document.querySelector('[data-reset="' + kind + '"]');

    var saved = readStore(key);
    boxes.forEach(function (box) {
      box.checked = saved[box.getAttribute("data-id")] === true;
    });

    function save() {
      var state = {};
      boxes.forEach(function (box) {
        if (box.checked) state[box.getAttribute("data-id")] = true;
      });
      writeStore(key, state);
    }

    function update() {
      var done = boxes.filter(function (box) {
        return box.checked;
      }).length;
      var pct = total ? Math.round((done / total) * 100) : 0;

      if (bar) {
        bar.style.setProperty("--p", pct + "%");
        bar.setAttribute("aria-valuemax", String(total));
        bar.setAttribute("aria-valuenow", String(done));
      }
      if (count) count.textContent = done + " / " + total + " 완료";
      if (doneMsg) doneMsg.hidden = done !== total;
    }

    boxes.forEach(function (box) {
      box.addEventListener("change", function () {
        save();
        update();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        boxes.forEach(function (box) {
          box.checked = false;
        });
        writeStore(key, {});
        update();
      });
    }

    update();
  });

  /* ── 3. 미리보기 확대(라이트박스) ── */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && typeof lightbox.showModal === "function") {
    document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-lightbox");
        var caption = btn.getAttribute("data-caption") || "";
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", function () {
      lightboxImg.src = "";
      lightboxImg.alt = "";
    });
  }
})();
