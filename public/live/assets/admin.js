(function () {
  "use strict";

  var API = "https://lpifvflyusncrplzotte.supabase.co/rest/v1/hall_counters";
  var KEY = "sb_publishable_71nOHPGjKJLAjunoL43pqA__qE3XYMc";
  var status = document.getElementById("status");
  var current = document.getElementById("current-online");

  function say(text) {
    status.textContent = text;
  }

  function load() {
    fetch(API + "?apikey=" + encodeURIComponent(KEY) + "&hall=eq.1&select=base", {
      cache: "no-store",
    })
      .then(function (r) {
        if (!r.ok) return r.text().then(function (t) { throw new Error(t || "HTTP " + r.status); });
        return r.json();
      })
      .then(function (rows) {
        if (rows && rows.length && current) current.textContent = rows[0].base;
      })
      .catch(function () {
        say("Не удалось получить текущее значение. Обновите страницу.");
      });
  }

  function save(value) {
    say("Сохраняем: " + value + " …");
    fetch(API + "?apikey=" + encodeURIComponent(KEY) + "&hall=eq.1", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ base: value, updated_at: new Date().toISOString() }),
    })
      .then(function (r) {
        if (!r.ok) return r.text().then(function (t) { throw new Error(t || "HTTP " + r.status); });
        if (current) current.textContent = value;
        say(
          "Готово: " +
            value +
            ". Во всех залах число перейдёт за ~15 секунд, затем каждые 10 секунд ±1…5, но не выходя за " +
            Math.max(0, value - 200) +
            "–" +
            (value + 200) +
            "."
        );
      })
      .catch(function (err) {
        say("Не удалось сохранить. " + (err && err.message ? err.message : "Попробуйте ещё раз."));
      });
  }

  document.querySelectorAll("button[data-value]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      save(parseInt(btn.getAttribute("data-value"), 10));
    });
  });

  document.querySelectorAll(".admin-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = parseInt(document.getElementById("input-online").value, 10);
      if (isNaN(value) || value < 0) {
        say("Введите целое число не меньше нуля.");
        return;
      }
      save(value);
    });
  });

  load();
  setInterval(load, 20000);
})();
