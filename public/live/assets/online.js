(function () {
  "use strict";

  var API = "https://lpifvflyusncrplzotte.supabase.co/rest/v1/hall_counters";
  var KEY = "sb_publishable_71nOHPGjKJLAjunoL43pqA__qE3XYMc";
  var SPREAD = 50; // разброс: base … base+50
  var STEPS = 5; // переход к новому числу за 5 шагов
  var STEP_MS = 3000; // раз в 3 секунды

  var el = document.getElementById("online-value");
  if (!el) return;
  // счётчик общий для всех залов: одна запись в базе (hall = 1)
  var hall = "1";
  var STORE = "forum-online";

  var base = 0; // до первого успешного ответа показываем ноль
  var shown = 0; // отображаемое число
  var timer = null; // таймер пошагового перехода

  function format(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (typeof data.base !== "number" || typeof data.shown !== "number") return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ base: base, shown: shown }));
    } catch (e) {}
  }

  function render(value) {
    shown = Math.round(value);
    el.textContent = format(shown);
    save();
  }

  function pick() {
    return base + Math.floor(Math.random() * (SPREAD + 1));
  }

  function targetForBase() {
    return base === 0 ? 0 : pick();
  }

  function stepTo(target) {
    if (timer) clearInterval(timer);
    var from = shown === null ? target : shown;
    if (shown === null) {
      render(target);
      return;
    }
    var i = 0;
    timer = setInterval(function () {
      i += 1;
      if (i >= STEPS) {
        clearInterval(timer);
        timer = null;
        render(target);
        return;
      }
      render(from + ((target - from) * i) / STEPS);
    }, STEP_MS);
  }

  function fetchBase() {
    // В адресе допустимы только параметры PostgREST: посторонний cache-buster даёт ошибку PGRST100.
    return fetch(API + "?apikey=" + encodeURIComponent(KEY) + "&hall=eq." + hall + "&select=base", {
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
          // после перезагрузки показываем прежнее число, если оно в диапазоне
          var cached = load();
          if (cached && cached.base === next && cached.shown >= next && cached.shown <= next + SPREAD) {
            render(cached.shown);
          } else {
            render(targetForBase());
          }
        } else if (next !== base) {
          base = next;
          stepTo(targetForBase()); // переход пачками: 5 шагов по 3 сек
        }
      })
      .catch(function () {});
  }

  render(0);
  fetchBase();
  setInterval(fetchBase, 10000); // следим за изменениями из админки
  setInterval(function () {
    if (base > 0 && timer === null) render(pick()); // каждые 30 сек новое число в диапазоне
  }, 30000);
})();
