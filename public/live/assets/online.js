(function () {
  "use strict";

  var API = "https://lpifvflyusncrplzotte.supabase.co/rest/v1/hall_counters";
  var KEY = "sb_publishable_71nOHPGjKJLAjunoL43pqA__qE3XYMc";
  var DRIFT_MS = 20000; // шаг каждые 20 секунд
  var UP_MAX = 5; // плюс: 1…5
  var DOWN_MAX = 1; // минус: не больше 1
  var LIMIT = 200; // не уходим дальше чем на 200 от базового
  var STEPS = 5; // переход к новому базовому числу за 5 шагов
  var STEP_MS = 3000; // раз в 3 секунды

  var el = document.getElementById("online-value");
  if (!el) return;
  var hall = "1"; // счётчик общий для всех залов
  var STORE = "forum-online";

  var base = null; // базовое число из админки
  var shown = 0; // отображаемое число
  var timer = null; // таймер пошагового перехода
  var reached = false; // базовое число уже точно достигнуто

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
      localStorage.setItem(STORE, JSON.stringify({ base: base, shown: shown, reached: reached }));
    } catch (e) {}
  }

  function clamp(value) {
    var low = Math.max(0, base - LIMIT);
    var high = base + LIMIT;
    if (value < low) return low;
    if (value > high) return high;
    return value;
  }

  function render(value) {
    shown = Math.round(value);
    el.textContent = format(shown);
    save();
  }

  function drift() {
    // Пока не дошли ровно до числа из админки — никакого рандома.
    if (base === null || base === 0 || timer !== null || !reached) return;
    var step;
    if (Math.random() < 0.5) {
      step = -(1 + Math.floor(Math.random() * DOWN_MAX)); // минус не больше 1
    } else {
      step = 1 + Math.floor(Math.random() * UP_MAX); // плюс 1…5
    }
    render(clamp(shown + step));
  }

  function stepTo(target) {
    if (timer) clearInterval(timer);
    reached = false;
    var from = shown;
    var i = 0;
    timer = setInterval(function () {
      i += 1;
      if (i >= STEPS) {
        clearInterval(timer);
        timer = null;
        render(target); // точно пришли к числу из админки
        reached = true;
        save();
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
          var cached = load();
          if (
            cached &&
            cached.reached === true &&
            cached.base === next &&
            cached.shown >= Math.max(0, next - LIMIT) &&
            cached.shown <= next + LIMIT
          ) {
            reached = true;
            render(cached.shown);
          } else {
            reached = true;
            render(next); // стартуем ровно с числа из админки
          }
        } else if (next !== base) {
          base = next;
          stepTo(next); // переход пачками: 5 шагов по 3 сек
        }
      })
      .catch(function () {});
  }

  fetchBase();
  setInterval(fetchBase, 10000); // следим за изменениями из админки
  setInterval(drift, DRIFT_MS); // каждые 20 секунд: −1 или +1…5
})();
