// "Hangi ürün bana uygun?" testi. Veriler sayfadaki #quiz-data içinde (content/quiz.mjs'ten üretilir).
(function () {
  "use strict";
  var root = document.getElementById("quiz");
  var dataEl = document.getElementById("quiz-data");
  if (!root || !dataEl) return;
  var D;
  try { D = JSON.parse(dataEl.textContent); } catch (e) { return; }

  var steps = root.querySelectorAll(".quiz-step");
  var total = steps.length;
  var progress = document.getElementById("quiz-progress");
  var bar = document.getElementById("quiz-bar");
  var back = document.getElementById("quiz-back");
  var result = document.getElementById("quiz-result");
  var answers = [];
  var current = 0;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function show(i, focus) {
    current = i;
    for (var k = 0; k < total; k++) steps[k].hidden = k !== i;
    result.hidden = true;
    progress.parentNode.hidden = false;
    progress.textContent = D.t.progress.replace("{n}", i + 1).replace("{t}", total);
    bar.style.width = ((i + 1) / total) * 100 + "%";
    back.hidden = i === 0;
    Array.prototype.forEach.call(steps[i].querySelectorAll(".quiz-option"), function (b) {
      b.setAttribute("aria-pressed", String(answers[i] === Number(b.getAttribute("data-a"))));
    });
    if (focus) steps[i].querySelector("h2").focus();
  }

  function rank() {
    var score = {};
    D.tie.forEach(function (id) { score[id] = 0; });
    D.scores.forEach(function (q, i) {
      var pts = q[answers[i]] || {};
      for (var id in pts) if (Object.prototype.hasOwnProperty.call(pts, id)) score[id] += pts[id];
    });
    return D.tie.slice().sort(function (a, b) {
      return score[b] - score[a] || D.tie.indexOf(a) - D.tie.indexOf(b);
    });
  }

  function card(id, main) {
    var p = D.products[id];
    return '<article class="quiz-card' + (main ? " quiz-card-main" : "") + '">' +
      '<a class="quiz-card-media" href="' + p.url + '" tabindex="-1" aria-hidden="true"><img src="' + p.img + '" alt="" width="400" height="600" loading="lazy"></a>' +
      '<div class="quiz-card-text">' +
      "<h3><a href=\"" + p.url + '">' + esc(p.name) + "</a></h3>" +
      '<p class="quiz-short">' + esc(p.short) + "</p>" +
      "<p>" + esc(p.why) + "</p>" +
      '<a class="btn' + (main ? "" : " btn-outline") + '" href="' + p.url + '">' + esc(D.t.details) + '<span class="sr-only">: ' + esc(p.name) + "</span></a>" +
      "</div></article>";
  }

  function finish() {
    var order = rank();
    var count = D.steps[answers[total - 1]] || 1;
    var picks = order.slice(0, count);
    var notes = [];
    if (picks.indexOf("retinal-shot") !== -1) notes.push(D.t.retinalNote);
    if (answers[D.sensitive[0]] === D.sensitive[1]) notes.push(D.t.sensitiveNote);
    notes.push(D.t.note);

    var html = '<p class="eyebrow">' + esc(D.t.resultEyebrow) + '</p><h2 tabindex="-1">' + esc(D.t.match) + "</h2>" + card(picks[0], true);
    if (picks.length > 1) {
      html += '<h3 class="quiz-also">' + esc(D.t.also) + '</h3><div class="quiz-more">' + picks.slice(1).map(function (id) { return card(id, false); }).join("") + "</div>";
    }
    html += '<div class="quiz-notes">' + notes.map(function (n) { return "<p>" + esc(n) + "</p>"; }).join("") + "</div>";
    html += '<p class="quiz-actions">' + (count > 2 ? '<a class="btn" href="' + D.routine + '">' + esc(D.t.routine) + "</a> " : "") +
      '<button type="button" class="btn btn-outline" id="quiz-retake">' + esc(D.t.retake) + "</button></p>";

    for (var k = 0; k < total; k++) steps[k].hidden = true;
    back.hidden = true;
    progress.parentNode.hidden = true;
    result.innerHTML = html;
    result.hidden = false;
    result.querySelector("h2").focus();
    document.getElementById("quiz-retake").addEventListener("click", function () {
      answers = [];
      show(0, true);
    });
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".quiz-option") : null;
    if (!b) return;
    var q = Number(b.getAttribute("data-q"));
    answers[q] = Number(b.getAttribute("data-a"));
    if (q < total - 1) show(q + 1, true);
    else finish();
  });
  back.addEventListener("click", function () { if (current > 0) show(current - 1, true); });

  root.hidden = false;
  show(0, false);
})();
