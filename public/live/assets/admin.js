(function () {
  "use strict";

  var API = "https://lpifvflyusncrplzotte.supabase.co/rest/v1/hall_counters";
  var KEY = "sb_publishable_71nOHPGjKJLAjunoL43pqA__qE3XYMc";
  var status = document.getElementById("status");

  function say(text) {
    status.textContent = text;
  }

  function load() {
    fetch(API + "?select=hall,base&order=hall", {
      headers: { apikey: KEY, Authorization: "Bearer " + KEY },
      cache: "no-store",
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (rows) {
        (rows || []).forEach(function (row) {
          var out = document.getElementById("current-" + row.hall);
          if (out) out.textContent = row.base;
        });
      })
      .catch(function () {
        say("Не удалось получить текущие значения. Обновите страницу.");
      });
  }

  function save(hall, value) {
    say("Сохраняем: зал " + hall + " → " + value + " …");
    fetch(API + "?hall=eq." + hall, {
      method: "PATCH",
      headers: {
        apikey: KEY,
        Authorization: "Bearer " + KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ base: value, updated_at: new Date().toISOString() }),
    })
      .then(function (r) {
        if (!r.ok) throw new Error("bad status");
        var out = document.getElementById("current-" + hall);
        if (out) out.textContent = value;
        say("Готово: зал " + hall + " — " + value + "–" + (value + 50) + ". В залах число перейдёт за ~15 секунд пачками.");
      })
      .catch(function () {
        say("Не удалось сохранить. Попробуйте ещё раз.");
      });
  }

  document.querySelectorAll("button[data-value]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      save(btn.getAttribute("data-hall"), parseInt(btn.getAttribute("data-value"), 10));
    });
  });

  document.querySelectorAll(".admin-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hall = form.getAttribute("data-hall");
      var input = document.getElementById("input-" + hall);
      var value = parseInt(input.value, 10);
      if (isNaN(value) || value < 0) {
        say("Введите целое число не меньше нуля.");
        return;
      }
      save(hall, value);
    });
  });

  load();
  setInterval(load, 20000);
})();
