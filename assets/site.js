/*
  Ashland Recall: reads assets/config.js (window.RECALL) and fills in the parts of
  each page that change. Every page is readable without this file; the HTML ships
  with the pre-launch defaults.
*/
(function () {
  "use strict";

  var C = window.RECALL || {};
  var ESTIMATE_LOW = 1600; // low end of the estimate, used while signaturesRequired is null
  var VOTE_VALUES = { yes: 1, no: 1, abstain: 1, absent: 1 };
  var NAMES = { ferguson: "Ferguson", dyson: "Dyson" };

  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function isHttp(u) { return typeof u === "string" && /^https?:\/\//i.test(u.trim()); }
  function isContact(u) { return typeof u === "string" && /^(https?:\/\/|mailto:)/i.test(u.trim()); }
  function toCount(v) {
    var n = parseInt(String(v == null ? "" : v).replace(/[^0-9]/g, ""), 10);
    return isFinite(n) ? n : null;
  }
  function link(href, text) {
    var a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = text;
    return a;
  }

  /* Campaign name and sponsor line */
  if (C.campaignName) $all("[data-campaign-name]").forEach(function (el) { el.textContent = C.campaignName; });
  if (C.sponsorLine) $all("[data-sponsor]").forEach(function (el) { el.textContent = C.sponsorLine; });

  /* Contact link: hidden unless contactUrl is set */
  if (isContact(C.contactUrl)) {
    $all("[data-contact]").forEach(function (el) {
      var a = el.querySelector("a");
      if (a) { a.href = C.contactUrl.trim(); a.target = "_blank"; a.rel = "noopener noreferrer"; }
      el.hidden = false;
    });
  }

  /* Stage banner */
  function stageText() {
    var stage = C.stage;
    if (stage === "circulating") {
      var t = "Petitions are approved for circulation. Sign in person.";
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(C.filedDate || "");
      if (m) {
        var filed = new Date(+m[1], +m[2] - 1, +m[3]);
        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var day = Math.round((today - filed) / 86400000) + 1;
        if (day >= 1 && day <= 90) t += " Day " + day + " of 90.";
        else if (day > 90) t += " The 90-day signature window has ended.";
      }
      return t;
    }
    if (stage === "submitted") return "Signatures submitted. The county is verifying.";
    return null; // pledge: keep the text already in the HTML
  }
  var st = stageText();
  if (st) $all("[data-stage-text]").forEach(function (el) { el.textContent = st; });

  /* "You are here" stop on the winding path: 1 while pledging (the HTML default),
     3 while circulating, 4 once submitted */
  var STOP = { pledge: 1, circulating: 3, submitted: 4 };
  var stop = STOP[C.stage] || 1;
  $all("[data-path]").forEach(function (el) {
    el.classList.remove("at-1", "at-3", "at-4");
    el.classList.add("at-" + stop);
  });

  /* Signature requirement text */
  var required = toCount(C.signaturesRequired);
  var goalOnly = toCount(C.signatureGoal);
  if (goalOnly !== null && goalOnly > 0) {
    required = null;
    $all("[data-signatures]").forEach(function (el) {
      el.textContent = "Our goal for each petition is " + fmt(goalOnly) + " signatures.";
    });
  } else if (required !== null && required > 0) {
    goalOnly = null;
    $all("[data-signatures]").forEach(function (el) {
      var buf0 = typeof C.bufferPct === "number" && C.bufferPct >= 0 ? C.bufferPct : 30;
      var cnt0 = toCount(C.bufferCount);
      el.textContent = cnt0 !== null && cnt0 > 0 ?
        "Required for each petition: " + fmt(required) + " valid signatures. Our goal is " + fmt(required + cnt0) + ", which leaves a cushion of " + fmt(cnt0) + " for signatures the county rejects." :
        "Required for each petition: " + fmt(required) + " valid signatures. Our goal is " + fmt(Math.ceil(required * (1 + buf0 / 100))) + ", which leaves a " + buf0 + "% cushion for signatures the county rejects.";
    });
  } else {
    required = null;
    goalOnly = null;
    if (C.signaturesEstimateText) {
      $all("[data-signatures]").forEach(function (el) {
        el.textContent = "Signatures needed for each petition: " + C.signaturesEstimateText + ".";
      });
    }
  }

  /* Pledge trackers */
  var pledges = {
    ferguson: toCount(C.pledges && C.pledges.ferguson) || 0,
    dyson: toCount(C.pledges && C.pledges.dyson) || 0
  };

  function renderTrackers() {
    var base = required || ESTIMATE_LOW;
    var buffer = typeof C.bufferPct === "number" && C.bufferPct >= 0 ? C.bufferPct : 30;
    var bufCount = required ? toCount(C.bufferCount) : null;
    if (!(bufCount > 0)) bufCount = null;
    var goal = goalOnly || (bufCount ? base + bufCount : Math.ceil(base * (1 + buffer / 100)));
    $all("[data-tracker]").forEach(function (el) {
      var who = el.getAttribute("data-tracker");
      var p = pledges[who] || 0;
      var count = el.querySelector("[data-count]");
      var bar = el.querySelector(".tracker-bar");
      var fill = el.querySelector(".tracker-fill");
      var req = el.querySelector(".tick-req");
      var legend = el.querySelector(".tracker-legend");
      var note = el.querySelector(".tracker-note");

      count.textContent = fmt(p) + (p === 1 ? " pledge" : " pledges");
      fill.style.width = Math.min(p / goal, 1) * 100 + "%";
      req.style.left = (base / goal) * 100 + "%";
      req.hidden = !!goalOnly;
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", String(goal));
      bar.setAttribute("aria-valuenow", String(Math.min(p, goal)));
      bar.setAttribute("aria-valuetext", fmt(p) + " pledges. " +
        (goalOnly ? "" : (required ? "Required " : "Low end of estimate ") + fmt(base) + ". ") + "Goal " + fmt(goal) + ".");

      var reqLabel = legend.querySelector("[data-req-label]");
      reqLabel.textContent = goalOnly ? "" :
        (required ? "Required: " : "Low end of estimate: ") + fmt(base);
      reqLabel.hidden = !!goalOnly;
      legend.querySelector("[data-goal-label]").textContent = goalOnly ?
        "Goal: " + fmt(goal) : (bufCount ? "Goal with a cushion of " + fmt(bufCount) + ": " : "Goal with " + buffer + "% cushion: ") + fmt(goal);

      if (!required && !goalOnly && C.signaturesEstimateText) {
        note.textContent = "Signatures required: " + C.signaturesEstimateText + ".";
        note.hidden = false;
      } else {
        note.hidden = true;
      }
      bar.hidden = false;
      legend.hidden = false;
    });
  }
  if (document.querySelector("[data-tracker]")) renderTrackers();

  var circ = toCount(C.circulators);
  if (circ !== null) {
    $all("[data-circulators]").forEach(function (el) {
      el.textContent = fmt(circ) + (circ === 1 ? " volunteer" : " volunteers") + " signed up to collect signatures";
    });
  }

  if (typeof C.countsUpdated === "string" && C.countsUpdated.trim()) {
    $all("[data-counts-updated]").forEach(function (el) {
      el.textContent = " Last updated " + C.countsUpdated.trim() + ".";
    });
  }

  /* Optional live counts from a published CSV (row 1 headers, row 2 numbers) */
  if (isHttp(C.countCsvUrl) && window.fetch && document.querySelector("[data-tracker]")) {
    fetch(C.countCsvUrl.trim(), { credentials: "omit", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("csv"); return r.text(); })
      .then(function (text) {
        var rows = text.trim().split(/\r?\n/).map(function (line) {
          return line.split(",").map(function (c) { return c.replace(/^\s*"|"\s*$/g, "").trim(); });
        });
        if (rows.length < 2) return;
        var head = rows[0].map(function (h) { return h.toLowerCase(); });
        var fi = head.indexOf("ferguson"); if (fi < 0) fi = 0;
        var di = head.indexOf("dyson"); if (di < 0) di = 1;
        var f = toCount(rows[1][fi]);
        var d = toCount(rows[1][di]);
        if (f !== null) pledges.ferguson = f;
        if (d !== null) pledges.dyson = d;
        renderTrackers();
      })
      .catch(function () { /* keep config values */ });
  }

  /* Dec 17, 2026 vote */
  var vote = C.vote || {};
  var tally = typeof vote.tally === "string" ? vote.tally.trim() : "";
  var voteSrc = isHttp(vote.sourceUrl) ? vote.sourceUrl.trim() : "";
  var PHRASE = { yes: "voted yes on", no: "voted no on", abstain: "abstained on", absent: "was absent for the vote on" };
  var LINE = {
    yes: "Voted yes on the TSC Plan.",
    no: "Voted no on the TSC Plan.",
    abstain: "Abstained on the TSC Plan.",
    absent: "Absent for the TSC Plan vote."
  };

  function addVoteSource(el) {
    if (!el) return;
    if (voteSrc) {
      el.querySelector("[data-vote-link]").appendChild(link(voteSrc, "Dec 17, 2026 record"));
      el.hidden = false;
    }
  }

  Object.keys(NAMES).forEach(function (who) {
    var v = vote[who];
    if (!VOTE_VALUES[v]) return;

    $all('[data-vote="' + who + '"]').forEach(function (el) {
      el.querySelector("[data-vote-text]").textContent =
        "On December 17, 2026, board member " + NAMES[who] + " " + PHRASE[v] + " the TSC Plan" +
        (tally ? " (" + tally + ")" : "") + ".";
      addVoteSource(el.querySelector("[data-vote-src]"));
      el.hidden = false;
    });

    $all('[data-vote-line="' + who + '"]').forEach(function (el) {
      el.textContent = LINE[v];
      el.hidden = false;
    });

    if (v === "yes") {
      $all('[data-vote-ground="' + who + '"]').forEach(function (el) {
        addVoteSource(el.querySelector("[data-vote-src]"));
        el.hidden = false;
      });
    }
  });

  /* Verified flags: [data-flag] content stays hidden until its flag is true */
  var flags = C.verified || {};
  $all("[data-flag]").forEach(function (el) {
    if (flags[el.getAttribute("data-flag")] === true) el.hidden = false;
  });

  /* Pledge buttons */
  if (isHttp(C.formUrl)) {
    $all("[data-pledge-actions]").forEach(function (el) {
      el.textContent = "";
      var a1 = link(C.formUrl.trim(), "Pledge to sign");
      a1.className = "btn btn-white";
      var a2 = link(C.formUrl.trim(), "Volunteer to collect signatures");
      a2.className = "btn btn-ghost";
      el.appendChild(a1);
      el.appendChild(a2);
    });
    /* Every other pledge call to action goes straight to the form in a new tab */
    $all('a[href="#pledge"]').forEach(function (a) {
      a.setAttribute("href", C.formUrl.trim());
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }
})();
