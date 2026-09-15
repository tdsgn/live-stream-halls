(function () {
  "use strict";

  var API = "https://lpifvflyusncrplzotte.supabase.co/rest/v1/hall_counters";
  var KEY = "sb_publishable_71nOHPGjKJLAjunoL43pqA__qE3XYMc";

  var el = document.getElementById("online-value");
  if (!el) return;
  var hall = el.getAttribute("data-hall");

  var base = null; // текущее базовое число из админки
  var shown = null; // отображаемое число
  var animation = null;

  function format(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function animateTo(target, duration) {
    if (animation) cancelAnimationFrame(animation);
    var from = shown === null ? target : shown;
    if (shown === null || duration <= 0) {
      shown = target;
      el.textContent = format(target);
      return;
    }
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      shown = from + (target - from) * eased;
      el.textContent = format(shown);
      if (t < 1) animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  }

  function pick() {
    return base + Math.floor(Math.random() * 101); // base … base+100
  }

  function fetchBase() {
    return fetch(API + "?hall=eq." + hall + "&select=base", {
      headers: { apikey: KEY, Authorization: "Bearer " + KEY },
      cache: "no-store",
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (rows) {
        if (!rows || !rows.length) return;
        var next = rows[0].base;
        if (base === null) {
          base = next;
          animateTo(pick(), 0);
        } else if (next !== base) {
          base = next;
          animateTo(pick(), 15000); // плавный переход к новому числу ~15 сек
        }
      })
      .catch(function () {});
  }

  fetchBase();
  setInterval(fetchBase, 10000); // следим за изменениями из админки
  setInterval(function () {
    if (base !== null) animateTo(pick(), 3000); // каждые 30 сек новое случайное число
  }, 30000);
})();
