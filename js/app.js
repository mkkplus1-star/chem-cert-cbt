/* =========================================================================
   화공 자격증 CBT — 위험물기능사 · 화학분석기사 필기 통합 CBT
   · 실제 공개 기출 회차 모의고사 / 랜덤 실전 모의고사 / 연습 모드
   · OMR 답안지 · 즉시 채점 · 구간(과목)별 정답률 · 오답노트 · 핵심 암기표
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------- 데이터 */
  var ROUNDS = {
    jy: (window.CC_JY_ROUNDS || []).slice(),
    ry: (window.CC_RY_ROUNDS || []).slice()
  };

  var SUBJ_JY = [
    { id: 1, name: "1~20번 구간", short: "1~20" },
    { id: 2, name: "21~40번 구간", short: "21~40" },
    { id: 3, name: "41~60번 구간", short: "41~60" }
  ];
  var SUBJ_RY = [
    { id: 1, name: "1과목 · 화학분석 과정관리", short: "화학분석 과정관리" },
    { id: 2, name: "2과목 · 화학물질 특성분석", short: "화학물질 특성분석" },
    { id: 3, name: "3과목 · 화학물질 구조분석", short: "화학물질 구조분석" },
    { id: 4, name: "4과목 · 시험법 밸리데이션", short: "시험법 밸리데이션" },
    { id: 5, name: "5과목 · 환경·안전관리", short: "환경·안전관리" }
  ];

  /* 2023년 이후 화학분석기사 출제기준(4과목 × 20문항 = 80문항) 재배치 */
  var SUBJ_RY_NEW = [
    { id: 1, name: "1과목 · 화학의 이해와 환경안전관리", short: "화학의 이해·환경안전", from: [5] },
    { id: 2, name: "2과목 · 분석계획수립과 분석화학기초", short: "분석계획·분석화학기초", from: [1, 4] },
    { id: 3, name: "3과목 · 화학물질특성분석", short: "화학물질특성분석", from: [2] },
    { id: 4, name: "4과목 · 화학물질구조 및 표면분석", short: "화학물질구조·표면분석", from: [3] }
  ];

  var CERT = {
    jy: {
      id: "jy", name: "위험물기능사", en: "Craftsman Hazardous Material", mark: "危",
      rounds: ROUNDS.jy, total: 60, minutes: 60,
      subjects: SUBJ_JY, subjectWord: "구간",
      pass: { score: 60, each: 0 },
      passNote: "100점 만점 60점 이상(36문항) · 과락 없음",
      schedule: { from: "2027-01-05", to: "2027-01-08", label: "2027년 1회 원서접수" },
      method: "객관식 4지 택일 · 60문항 · 60분",
      basis: "2025.1.1~2029.12.31 출제기준 · 단일 과목(위험물의 성질 및 안전관리)"
    },
    ry: {
      id: "ry", name: "화학분석기사", en: "Engineer Chemical Analysis", mark: "분",
      rounds: ROUNDS.ry, total: 100, minutes: 150,
      subjects: SUBJ_RY, subjectWord: "과목",
      pass: { score: 60, each: 40 },
      passNote: "평균 60점 이상 + 과목별 40점 이상",
      schedule: { from: "2027-01-18", to: "2027-01-21", label: "2027년 1회 원서접수" },
      method: "객관식 4지 택일 · 2020~2022년 시행 100문항 · 150분",
      basis: "수록 기출은 2020~2022년 시행분(5과목 100문항). 2023년 이후는 4과목 80문항·120분"
    }
  };
  Object.keys(CERT).forEach(function (k) {
    CERT[k].bank = [];
    CERT[k].rounds.forEach(function (r) {
      r.qs.forEach(function (q) {
        q.rid = r.id; q.qid = r.id + "-" + q.n; q.roundLabel = r.label; q.roundShort = r.short;
        CERT[k].bank.push(q);
      });
    });
  });

  /* ---------------------------------------------------------------- 상태 */
  var LS_CERT = "cc.cert.v1";
  var LS_WRONG = "cc.wrong.v1";
  var LS_HIST = "cc.hist.v1";

  var S = {
    cert: "jy",
    view: "home",
    exam: null,
    result: null,
    practice: null,
    memo: { jy: 0, ry: 0 },
    tick: null
  };
  var $main = document.getElementById("main");
  var $timer = document.getElementById("timer");

  /* ---------------------------------------------------------------- 유틸 */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function fmt(s) {
    return esc(s).replace(/\[\[IMG:([^\]]+)\]\]/g, function (_, p) {
      return '<img src="' + esc(p) + '" alt="문항 도표" loading="lazy">';
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function hms(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad(m) + ":" + pad(s);
  }
  function pct(a, b) { return b ? Math.round((a / b) * 1000) / 10 : 0; }
  function nowISO() { return new Date().toISOString(); }
  function dayLabel(iso) {
    var d = new Date(iso), t = new Date();
    return d.getFullYear() + "." + pad(d.getMonth() + 1) + "." + pad(d.getDate()) + " " +
      pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }
  function store(key, val) {
    try {
      if (val === undefined) {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* localStorage 사용 불가 시 무시 */ }
    return null;
  }
  function toast(msg) {
    var wrap = document.getElementById("toastWrap");
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2400);
  }
  function modal(opts) {
    var root = document.getElementById("modalRoot");
    root.innerHTML =
      '<div class="modal-backdrop" data-act="modal-close">' +
        '<div class="modal" role="dialog" aria-modal="true">' +
          "<h3>" + esc(opts.title) + "</h3>" +
          "<p>" + esc(opts.body) + "</p>" +
          '<div class="modal-actions">' +
            '<button class="btn btn-outline" type="button" data-act="modal-close">' + esc(opts.cancel || "취소") + "</button>" +
            '<button class="btn ' + (opts.danger ? "btn-danger" : "btn-primary") + '" type="button" data-act="modal-ok">' + esc(opts.ok || "확인") + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";
    var ok = $('[data-act="modal-ok"]', root);
    ok.addEventListener("click", function () { closeModal(); if (opts.onOk) opts.onOk(); });
    $(".modal-backdrop", root).addEventListener("click", function (e) {
      if (e.target === e.currentTarget) closeModal();
    });
  }
  function closeModal() { document.getElementById("modalRoot").innerHTML = ""; }

  /* ---------------------------------------------------------------- 저장소 */
  function wrongAll() { return store(LS_WRONG) || { jy: {}, ry: {} }; }
  function wrongOf(cert) { var w = wrongAll(); return w[cert] || {}; }
  function wrongCount(cert) { return Object.keys(wrongOf(cert)).length; }
  function addWrong(cert, qid) {
    var w = wrongAll();
    w[cert] = w[cert] || {};
    var cur = w[cert][qid] || { c: 0 };
    w[cert][qid] = { c: cur.c + 1, t: nowISO() };
    store(LS_WRONG, w);
  }
  function delWrong(cert, qid) {
    var w = wrongAll();
    if (w[cert]) { delete w[cert][qid]; store(LS_WRONG, w); }
  }
  function clearWrong(cert) {
    var w = wrongAll(); w[cert] = {}; store(LS_WRONG, w);
  }
  function histAll() { return store(LS_HIST) || []; }
  function addHist(rec) {
    var h = histAll(); h.unshift(rec); h = h.slice(0, 30); store(LS_HIST, h);
  }
  function histOf(cert) { return histAll().filter(function (r) { return r.cert === cert; }); }
  function bestOf(cert) {
    var h = histOf(cert);
    if (!h.length) return null;
    return h.reduce(function (a, b) { return b.score > a.score ? b : a; }, h[0]);
  }
  function findQ(cert, qid) {
    var bank = CERT[cert].bank;
    for (var i = 0; i < bank.length; i++) if (bank[i].qid === qid) return bank[i];
    return null;
  }

  /* ---------------------------------------------------------------- 라우팅 */
  function setCert(id) {
    if (!CERT[id]) return;
    if (S.exam && !S.exam.done) { toast("시험 중에는 종목을 바꿀 수 없습니다."); return; }
    S.cert = id;
    S.view = "home";
    S.exam = null; S.result = null; S.practice = null;
    stopTimer(); $timer.classList.add("hidden");
    store(LS_CERT, id);
    render();
  }
  function go(view) {
    if (S.exam && !S.exam.done && view !== "exam") {
      modal({
        title: "시험을 그만둘까요?",
        body: "지금 나가면 이번 응시 기록은 저장되지 않습니다.",
        ok: "나가기", cancel: "계속 풀기", danger: true,
        onOk: function () { S.exam = null; stopTimer(); $timer.classList.add("hidden"); document.body.classList.remove("exam-mode"); S.view = view; render(); }
      });
      return;
    }
    if (view !== "practice") { S.practice = null; }
    S.view = view;
    if (view !== "exam" && view !== "practice") {
      S.exam = null; stopTimer(); $timer.classList.add("hidden"); document.body.classList.remove("exam-mode");
    }
    render();
  }

  function render() {
    var c = CERT[S.cert];
    $$("[data-cert]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-cert") === S.cert);
    });
    window.scrollTo({ top: 0, behavior: "auto" });
    if (S.view === "home") renderHome(c);
    else if (S.view === "rounds") renderRounds(c);
    else if (S.view === "mock") renderMock(c);
    else if (S.view === "exam") renderExam();
    else if (S.view === "result") renderResult();
    else if (S.view === "practice") renderPractice();
    else if (S.view === "wrong") renderWrong(c);
    else if (S.view === "memo") renderMemo(c);
  }

  function navTabs(active) {
    var c = CERT[S.cert];
    var wc = wrongCount(S.cert);
    var items = [
      ["home", "홈"], ["rounds", "기출 회차"], ["mock", "실전 모의고사"],
      ["practice", "연습"], ["wrong", "오답노트" + (wc ? " " + wc : "")], ["memo", "암기표"]
    ];
    return '<div class="tabs" role="tablist">' + items.map(function (it) {
      return '<button type="button" class="tab' + (active === it[0] ? " on" : "") + '" data-act="nav" data-view="' + it[0] + '">' + it[1] + "</button>";
    }).join("") + "</div>";
  }

  /* ---------------------------------------------------------------- 홈 */
  function dday(dateStr) {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var d = new Date(dateStr + "T00:00:00+09:00");
    return Math.round((d - t) / 86400000);
  }
  function renderHome(c) {
    var jy = CERT.jy, ry = CERT.ry;
    var d = dday(c.schedule.from);
    var best = bestOf(c.id);
    var wc = wrongCount(c.id);
    var roundsN = c.rounds.length, qN = c.bank.length;

    var html = "";
    html += '<section class="hero">' +
      '<div class="hero-top"><span class="pill"><span class="dot"></span>2027년 1회 대비 · 필기 CBT</span>' +
      '<span class="pill">공개 기출 원문 수록</span></div>' +
      "<h1>" + c.name + " 필기,<br><em>실제 기출로 OMR까지</em> 한 번에</h1>" +
      '<p class="lead">' + c.rounds.length + "회차 " + qN.toLocaleString() + "문항의 공개 기출을 실제 시험과 같은 OMR 답안지로 풉니다. " +
      "제출하면 즉시 채점되고 " + (c.id === "jy" ? "구간별" : "과목별") + " 정답률·문항별 해설·오답노트까지 이어집니다.</p>" +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + roundsN + "</b><span>수록 회차</span></div>" +
        '<div class="hero-stat"><b>' + qN.toLocaleString() + "</b><span>수록 문항</span></div>" +
        '<div class="hero-stat"><b>' + c.total + "</b><span>실전 문항 수</span></div>" +
        '<div class="hero-stat"><b>' + (d > 0 ? "D-" + d : d === 0 ? "D-DAY" : "접수 종료") + "</b><span>" + c.schedule.label + "</span></div>" +
      "</div></section>";

    /* 종목 전환 */
    html += '<div class="cert-switch">' +
      certPick(jy) + certPick(ry) +
      "</div>";

    /* 일정 */
    html += '<div class="sched">' +
      '<div class="sched-item"><span>위험물기능사 · 2027년 1회 원서접수</span><b>2027. 1. 5(화) ~ 1. 8(금)</b>' +
        "<em class=\"" + (dday("2027-01-05") <= 30 ? "hot" : "") + "\">" + ddText("2027-01-05") + "</em></div>" +
      '<div class="sched-item"><span>화학분석기사 · 2027년 1회 원서접수</span><b>2027. 1. 18(월) ~ 1. 21(목)</b>' +
        "<em class=\"" + (dday("2027-01-18") <= 30 ? "hot" : "") + "\">" + ddText("2027-01-18") + "</em></div>" +
      "</div>";

    /* 메뉴 */
    html += '<div class="section-head"><div><h2>' + c.name + " 학습 메뉴</h2>" +
      "<p>" + c.method + " · " + c.passNote + "</p></div></div>";
    html += '<div class="menu-grid">' +
      menuCard("rounds", "📚", "기출 회차 모의고사", roundsN + "개 회차를 실제 시험 시간(" + c.minutes + "분)으로 풉니다.", roundsN + "회차") +
      menuCard("mock", "🎯", "실전 랜덤 모의고사", c.id === "jy"
        ? "전 회차에서 구간별로 고르게 60문항을 뽑아 실전처럼 풉니다."
        : "기출 구성 그대로 100문항, 또는 2023년 이후 출제기준 4과목 80문항으로 풉니다.", "2가지 구성") +
      menuCard("practice", "✏️", "연습 모드", "회차·" + c.subjectWord + "·오답 범위를 골라 한 문항씩 정답과 해설을 바로 확인합니다.", "즉시 해설") +
      menuCard("wrong", "🔁", "오답노트", wc ? "저장된 오답 " + wc + "문항을 반복해서 풀어 봅니다." : "틀린 문항이 자동으로 쌓입니다. 시험을 한 번 풀어 보세요.", wc ? wc + "문항" : "비어 있음") +
      menuCard("memo", "📌", "핵심 암기표", c.id === "jy" ? "유별 지정수량·성질·소화방법·시설 수치를 표로 정리했습니다." : "기기분석·적정·분광법·통계 공식표를 표로 정리했습니다.", "시험 직전") +
      "</div>";

    /* 최근 회차 */
    html += '<div class="section-head"><div><h2>최근 기출 회차</h2><p>카드를 누르면 바로 시험이 시작됩니다.</p></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="nav" data-view="rounds">전체 회차 보기 →</button></div>';
    html += '<div class="round-strip">' + c.rounds.slice(0, 8).map(function (r) {
      return '<button type="button" class="round-chip" data-act="start-round" data-round="' + r.id + '">' +
        "<b>" + esc(r.label.replace("년 ", ".").replace("제", "").replace("회", "")) + "</b>" +
        "<span>" + r.qs.length + "문항</span></button>";
    }).join("") + "</div>";

    /* 내 기록 */
    if (best || wc) {
      html += '<div class="stat-grid">' +
        tile(histOf(c.id).length + "회", "응시 기록") +
        tile(best ? best.score + "점" : "-", "최고 점수") +
        tile(wc + "문항", "오답노트") +
        tile(best ? (best.pass ? "합격" : "불합격") : "-", "최고 기록 판정") +
        "</div>";
    }

    /* 안내 */
    html += noticeBox(c);

    /* 위험물기능장 상호 링크 */
    html += '<a class="xlink" href="https://mkkplus1-star.github.io/hazmat-master-cbt/" target="_blank" rel="noopener">' +
      '<div class="xl-t"><b>위험물기능장 필기·실기 CBT도 있습니다</b>' +
      "<span>기출 596문항 + 실기 165문항 자가채점 · 같은 제작자가 만든 자매 앱</span></div>" +
      '<span class="xl-go">열기 →</span></a>';

    $main.innerHTML = html;
  }
  function certPick(c) {
    return '<button type="button" class="cert-pick ' + c.id + (S.cert === c.id ? " on" : "") + '" data-act="cert" data-cert="' + c.id + '">' +
      '<span class="ci">' + c.mark + "</span>" +
      '<span class="ct"><b>' + c.name + "</b><span>" + c.method + "</span></span>" +
      '<span class="cnt">' + c.rounds.length + "회차 · " + c.bank.length.toLocaleString() + "문항</span></button>";
  }
  function ddText(dateStr) {
    var d = dday(dateStr);
    if (d > 0) return "접수 시작까지 " + d + "일";
    if (d === 0) return "오늘 접수 시작";
    return "접수 기간이 지났습니다 · 큐넷 공고 확인";
  }
  function menuCard(view, icon, title, desc, badge) {
    return '<button type="button" class="menu-card" data-act="nav" data-view="' + view + '">' +
      '<span class="badge-count">' + badge + "</span>" +
      '<span class="icon">' + icon + "</span>" +
      '<span class="card-title">' + title + "</span>" +
      '<span class="card-desc">' + desc + "</span>" +
      '<span class="go">시작하기 →</span></button>';
  }
  function tile(v, l) { return '<div class="stat-tile"><b>' + v + "</b><span>" + l + "</span></div>"; }
  function noticeBox(c) {
    if (c.id === "jy") {
      return '<div class="notice warn"><span class="ico">⚠️</span><div>' +
        "<b>법령·수치 문항은 출제 당시 기준입니다.</b> 지정수량·시설 수치가 걸린 문항에는 「법령·수치 참고」 배지가 붙습니다. " +
        "2024. 7. 31. 시행령 별표 1 개정(피크린산·트리니트로톨루엔·테트릴 등) 이후 달라진 값이 있으니, " +
        "암기표의 <b>현행 기준</b>을 우선하고 응시 전 국가법령정보센터에서 확인하세요. " +
        "또한 2025년 이후 출제기준은 <b>단일 과목(위험물의 성질 및 안전관리)</b>이며 과락이 없습니다." +
        "</div></div>";
    }
    return '<div class="notice info"><span class="ico">ℹ️</span><div>' +
      "<b>수록 기출은 2020~2022년 시행분입니다.</b> 당시에는 5과목 · 100문항 · 150분이었고, " +
      "2023년 이후 출제기준은 <b>4과목 · 80문항 · 120분</b>(화학의 이해와 환경안전관리 / 분석계획수립과 분석화학기초 / " +
      "화학물질특성분석 / 화학물질구조 및 표면분석)으로 바뀌었습니다. 실전 모의고사에서 <b>현행 4과목 80문항</b> 구성을 따로 제공합니다." +
      "</div></div>";
  }

  /* ---------------------------------------------------------------- 회차 목록 */
  function renderRounds(c) {
    var html = navTabs("rounds");
    html += '<div class="section-head"><div><h2>' + c.name + " 기출 회차</h2>" +
      "<p>" + c.rounds.length + "회차 · " + c.bank.length.toLocaleString() + "문항 · 회차당 " +
      c.rounds[0].qs.length + "문항 / " + c.minutes + "분</p></div></div>";
    html += '<div class="round-grid">' + c.rounds.map(function (r) {
      var noex = r.qs.filter(function (q) { return !q.e; }).length;
      return '<button type="button" class="round-card" data-act="start-round" data-round="' + r.id + '">' +
        '<span class="rc-top"><b>' + esc(r.label) + "</b><span class=\"rc-date\">" + r.date.replace(/-/g, ".") + "</span></span>" +
        '<span class="rc-mid">' + r.qs.length + "문항 · " + c.minutes + "분 · " +
        (c.id === "jy" ? "단일 과목" : "5과목") + "</span>" +
        '<span class="rc-mid">' + (noex ? "해설 " + (r.qs.length - noex) + "문항 제공" : "전 문항 해설 수록") + "</span>" +
        '<span class="rc-go">시험 시작 →</span></button>';
    }).join("") + "</div>";
    html += '<div class="notice"><span class="ico">📄</span><div>모든 문항은 한국산업인력공단(Q-Net) 공개 기출 원문을 전자문제집 CBT(comcbt)에서 그대로 옮겼습니다. ' +
      "문항 번호·보기 4개·정답·" + (c.id === "jy" ? "구간" : "과목") + " 구분을 회차별로 검증했습니다.</div></div>";
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 모의고사 설정 */
  function renderMock(c) {
    var html = navTabs("mock");
    html += '<div class="section-head"><div><h2>실전 랜덤 모의고사</h2><p>' +
      (c.id === "jy" ? "8회차 480문항에서 구간별 20문항씩 고르게 뽑아 60문항을 구성합니다."
        : "기출 구성(5과목 100문항)과 2023년 이후 출제기준(4과목 80문항) 중 골라 풉니다.") +
      "</p></div></div>";

    html += '<div class="setup-grid">';
    if (c.id === "jy") {
      html += setupBox("기출 구성 그대로", "60문항 · 60분", "전 회차에서 1~20 / 21~40 / 41~60 구간별 20문항씩", "mock-start", "jy-a", "60문항 시작");
    } else {
      html += setupBox("기출 구성 그대로 (5과목)", "100문항 · 150분", "2020~2022년 시행 기출 구성 · 과목별 20문항", "mock-start", "ry-100", "100문항 시작");
      html += setupBox("현행 출제기준 4과목", "80문항 · 120분", "2023년 이후 4과목 체계로 기출 문항을 재배치 · 과목별 20문항", "mock-start", "ry-80", "80문항 시작");
    }
    html += "</div>";

    if (c.id === "ry") {
      html += '<div class="notice info" style="margin-top:18px"><span class="ico">🔄</span><div>' +
        "<b>현행 4과목 재배치 기준</b><br>" +
        "1과목 화학의 이해와 환경안전관리 ← 기존 5과목 환경·안전관리<br>" +
        "2과목 분석계획수립과 분석화학기초 ← 기존 1과목 화학분석 과정관리 + 4과목 시험법 밸리데이션<br>" +
        "3과목 화학물질특성분석 ← 기존 2과목 · 4과목 화학물질구조 및 표면분석 ← 기존 3과목<br>" +
        "기출에 없는 신규 범위(일반화학·표면분석 일부)는 포함되지 않으므로, 실제 시험 범위는 큐넷 출제기준으로 확인하세요." +
        "</div></div>";
    }

    html += '<div class="section-head"><div><h2>오답 집중 모의고사</h2><p>오답노트에 저장된 문항만 모아 다시 풉니다.</p></div></div>';
    var wc = wrongCount(c.id);
    html += '<button class="btn btn-outline" type="button" data-act="mock-wrong"' + (wc ? "" : " disabled") + ">" +
      "오답 " + wc + "문항으로 모의고사" + (wc ? "" : " (오답노트 비어 있음)") + "</button>";

    $main.innerHTML = html;
  }
  function setupBox(title, sub, desc, act, mode, btn) {
    return '<div class="setup-box"><h4>' + title + "</h4>" +
      '<p class="hint">' + sub + "</p>" +
      '<p style="font-size:13px;color:var(--ink-2);line-height:1.7;margin:0">' + desc + "</p>" +
      '<div class="setup-actions"><button class="btn btn-primary" type="button" data-act="' + act + '" data-mode="' + mode + '">' + btn + "</button></div></div>";
  }

  /* ---------------------------------------------------------------- 시험 */
  function startExam(opts) {
    /* opts: {mode, title, qs, minutes, subjects} */
    S.exam = {
      mode: opts.mode,
      title: opts.title,
      qs: opts.qs,
      subjects: opts.subjects,
      minutes: opts.minutes,
      answers: {},
      flags: {},
      idx: 0,
      startedAt: Date.now(),
      endsAt: Date.now() + opts.minutes * 60000,
      done: false
    };
    S.view = "exam";
    document.body.classList.add("exam-mode");
    render();
    startTimer();
  }

  function startRound(rid) {
    var c = CERT[S.cert];
    var r = c.rounds.filter(function (x) { return x.id === rid; })[0];
    if (!r) return;
    var qs = r.qs.map(function (q) { return q; });
    startExam({
      mode: "round", title: r.label + " 기출",
      qs: qs, minutes: c.minutes, subjects: c.subjects
    });
  }

  function buildRandom(cert, mode) {
    var c = CERT[cert];
    var qs = [];
    if (cert === "jy") {
      SUBJ_JY.forEach(function (s) {
        var pool = c.bank.filter(function (q) { return q.s === s.id; });
        qs = qs.concat(shuffle(pool).slice(0, 20));
      });
      return { qs: qs, subjects: SUBJ_JY, minutes: 60, title: "실전 랜덤 모의고사 (60문항)" };
    }
    if (mode === "ry-80") {
      var subs = SUBJ_RY_NEW;
      subs.forEach(function (ns) {
        var pool = c.bank.filter(function (q) { return ns.from.indexOf(q.s) >= 0; });
        var picked = shuffle(pool).slice(0, 20).map(function (q) {
          var o = {}; for (var k in q) o[k] = q[k];
          o.ms = ns.id; return o;
        });
        qs = qs.concat(picked);
      });
      return { qs: qs, subjects: subs, minutes: 120, title: "현행 4과목 모의고사 (80문항)" };
    }
    SUBJ_RY.forEach(function (s) {
      var pool = c.bank.filter(function (q) { return q.s === s.id; });
      qs = qs.concat(shuffle(pool).slice(0, 20));
    });
    return { qs: qs, subjects: SUBJ_RY, minutes: 150, title: "실전 랜덤 모의고사 (100문항)" };
  }

  function startMock(mode) {
    var b = buildRandom(S.cert, mode);
    startExam({ mode: "random", title: b.title, qs: b.qs, minutes: b.minutes, subjects: b.subjects });
  }

  function startWrongExam() {
    var c = CERT[S.cert];
    var w = wrongOf(S.cert);
    var qs = Object.keys(w).map(function (qid) { return findQ(S.cert, qid); }).filter(Boolean);
    if (!qs.length) { toast("오답노트가 비어 있습니다."); return; }
    qs = shuffle(qs);
    startExam({
      mode: "wrong", title: "오답 집중 모의고사 (" + qs.length + "문항)",
      qs: qs, minutes: Math.max(10, Math.ceil(qs.length * 1.1)), subjects: c.subjects
    });
  }

  function startTimer() {
    stopTimer();
    var e = S.exam;
    if (!e) return;
    $timer.classList.remove("hidden");
    var tick = function () {
      if (!S.exam || S.exam.done) { stopTimer(); return; }
      var left = (S.exam.endsAt - Date.now()) / 1000;
      $timer.textContent = hms(left);
      $timer.classList.toggle("warn", left <= 300);
      if (left <= 0) { stopTimer(); toast("시험 시간이 끝났습니다. 자동 제출합니다."); submitExam(true); }
    };
    tick();
    S.tick = setInterval(tick, 1000);
  }
  function stopTimer() {
    if (S.tick) { clearInterval(S.tick); S.tick = null; }
  }

  function subjOf(e, q) {
    if (q.ms) return q.ms;
    return q.s;
  }

  function renderExam() {
    var e = S.exam;
    if (!e) { go("home"); return; }
    var q = e.qs[e.idx];
    var c = CERT[S.cert];
    var answered = Object.keys(e.answers).length;
    var flagged = Object.keys(e.flags).filter(function (k) { return e.flags[k]; }).length;
    var subj = null;
    for (var i = 0; i < e.subjects.length; i++) if (e.subjects[i].id === subjOf(e, q)) subj = e.subjects[i];
    var tags = [];
    if (e.mode === "round") tags.push('<span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>");
    else if (e.mode === "wrong") tags.push('<span class="tag src-yt">오답 재시험</span>');
    else tags.push('<span class="tag src-round">랜덤 출제</span>');
    if (subj) tags.push('<span class="tag subject">' + esc(subj.name) + "</span>");
    if (q.l) tags.push('<span class="tag law">법령·수치 참고</span>');

    var html = '<div class="exam-bar">' +
      '<div class="exam-title"><h2>' + esc(e.title) + "</h2></div>" +
      '<div class="spacer"></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="exam-submit">답안 제출</button>' +
      "</div>";

    html += '<div class="exam-layout"><div>' +
      '<div class="exam-progress" style="max-width:none;margin-bottom:14px">' +
        '<div class="progress-bar"><i style="width:' + pct(answered, e.qs.length) + '%"></i></div>' +
        '<div class="label"><span>진행 ' + (e.idx + 1) + " / " + e.qs.length + "</span><span>답안 " + answered + " · 표시 " + flagged + "</span></div>" +
      "</div>" +
      '<div class="q-card">' +
        '<div class="q-head"><div class="q-num"><b>' + (e.idx + 1) + '</b><span>/ ' + e.qs.length + "</span></div>" +
        '<div class="q-tags">' + tags.join("") +
          '<button type="button" class="flag-btn' + (e.flags[e.idx] ? " on" : "") + '" data-act="exam-flag">' +
          (e.flags[e.idx] ? "★ 표시됨" : "☆ 표시") + "</button></div></div>" +
        '<p class="q-text">' + fmt(q.q) + "</p>" +
        '<div class="options">' + q.o.map(function (o, oi) {
          var sel = e.answers[e.idx] === oi;
          return '<button type="button" class="option' + (sel ? " selected" : "") + '" data-act="exam-pick" data-c="' + oi + '">' +
            '<span class="mark">' + (oi + 1) + "</span><span>" + fmt(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="q-nav"><div class="side">' +
          '<button class="btn btn-outline" type="button" data-act="exam-prev"' + (e.idx === 0 ? " disabled" : "") + ">← 이전</button>" +
          '<button class="btn btn-outline" type="button" data-act="exam-clear"' + (e.answers[e.idx] == null ? " disabled" : "") + ">답 지우기</button>" +
        "</div>" +
        (e.idx === e.qs.length - 1
          ? '<button class="btn btn-primary" type="button" data-act="exam-submit">마지막 문항 · 제출하기</button>'
          : '<button class="btn btn-primary" type="button" data-act="exam-next">다음 →</button>') +
        "</div>" +
      "</div></div>";

    /* OMR */
    html += '<aside class="omr-panel" id="omrPanel">' +
      '<div class="omr-head"><h3>OMR 답안지</h3><span>' + esc(c.name) + "</span>" +
      '<button class="omr-close" type="button" data-act="omr-close" aria-label="닫기">✕</button></div>' +
      '<div class="omr-counts">' +
        '<div class="omr-count done"><b>' + answered + "</b><span>답안</span></div>" +
        '<div class="omr-count todo"><b>' + (e.qs.length - answered) + "</b><span>미답</span></div>" +
        '<div class="omr-count flag"><b>' + flagged + "</b><span>표시</span></div>" +
      "</div>" +
      '<div class="omr-grid">' + e.qs.map(function (_, i) {
        var cls = "omr-cell";
        if (e.answers[i] != null) cls += " answered";
        if (e.flags[i]) cls += " flagged";
        if (i === e.idx) cls += " current";
        return '<button type="button" class="' + cls + '" data-act="exam-jump" data-i="' + i + '">' + (i + 1) +
          (e.flags[i] ? '<span class="dotflag"></span>' : "") + "</button>";
      }).join("") + "</div>" +
      '<div class="omr-legend"><span class="l-done"><i></i>답안 완료</span><span class="l-todo"><i></i>미답</span><span class="l-flag"><i></i>표시</span></div>' +
      '<button class="btn btn-primary omr-submit" type="button" data-act="exam-submit">답안 제출하고 채점</button>' +
      '<p class="omr-note">제출하면 즉시 채점됩니다.<br>미답 문항은 오답 처리됩니다.</p>' +
      "</aside></div>";

    html += '<button class="omr-toggle" type="button" data-act="omr-open">답안지 <span class="cnt">' + answered + "/" + e.qs.length + "</span></button>";
    html += '<div class="omr-backdrop" data-act="omr-close"></div>';

    $main.innerHTML = html;
  }

  function pickAnswer(c) {
    var e = S.exam; if (!e) return;
    e.answers[e.idx] = c;
    renderExam();
  }

  function submitExam(auto) {
    var e = S.exam; if (!e || e.done) return;
    var unanswered = e.qs.length - Object.keys(e.answers).length;
    if (!auto && unanswered > 0) {
      modal({
        title: "미답 문항이 " + unanswered + "개 있습니다",
        body: "지금 제출하면 미답 문항은 오답 처리됩니다. 제출할까요?",
        ok: "제출", cancel: "계속 풀기", danger: true,
        onOk: function () { doSubmit(); }
      });
      return;
    }
    doSubmit();
  }

  function doSubmit() {
    var e = S.exam; if (!e || e.done) return;
    e.done = true;
    stopTimer(); $timer.classList.add("hidden");
    document.body.classList.remove("exam-mode");

    var c = CERT[S.cert];
    var per = {}, wrongList = [];
    e.subjects.forEach(function (s) { per[s.id] = { ok: 0, n: 0 }; });
    var correct = 0, unanswered = 0;
    e.qs.forEach(function (q, i) {
      var sid = subjOf(e, q);
      if (!per[sid]) per[sid] = { ok: 0, n: 0 };
      per[sid].n++;
      var picked = e.answers[i];
      if (picked == null) { unanswered++; wrongList.push(q); return; }
      if (picked === q.a - 1) { correct++; per[sid].ok++; }
      else wrongList.push(q);
    });
    var total = e.qs.length;
    var score = Math.round((correct / total) * 1000) / 10;
    var subjPass = e.subjects.every(function (s) {
      if (!per[s.id] || !per[s.id].n) return true;
      return pct(per[s.id].ok, per[s.id].n) >= c.pass.each;
    });
    var pass = score >= c.pass.score && subjPass;

    /* 오답노트 저장 */
    wrongList.forEach(function (q) { addWrong(S.cert, q.qid); });

    var spent = Math.min(e.minutes * 60, Math.round((Date.now() - e.startedAt) / 1000));
    var rec = {
      cert: S.cert, title: e.title, score: score, pass: pass, total: total,
      correct: correct, date: nowISO(), mode: e.mode
    };
    addHist(rec);

    S.result = {
      exam: e, per: per, correct: correct, total: total, score: score, pass: pass,
      subjPass: subjPass, unanswered: unanswered, spent: spent, wrongList: wrongList,
      subjWord: c.subjectWord
    };
    S.exam = null;
    S.view = "result";
    render();
  }

  /* ---------------------------------------------------------------- 결과 */
  function renderResult() {
    var r = S.result; if (!r) { go("home"); return; }
    var e = r.exam, c = CERT[S.cert];
    var ringColor = r.pass ? "#0b7a55" : "#d92b3a";
    var html = navTabs("");

    html += '<div class="result-hero">' +
      '<div class="score-ring" style="--pct:' + r.score + ";--ring-color:" + ringColor + '">' +
        '<div class="inner"><b>' + r.score + '</b><span>100점 만점</span></div></div>' +
      '<div class="result-summary">' +
        '<span class="result-badge ' + (r.pass ? "pass" : "fail") + '">' + (r.pass ? "✔ 합격 기준 통과" : "✕ 합격 기준 미달") + "</span>" +
        "<h2>" + esc(e.title) + "</h2>" +
        "<p>" + esc(c.name) + " · " + r.total + "문항 · " + c.passNote + "</p>" +
        '<div class="result-kpis">' +
          "<div><b>" + r.correct + "</b><span>정답</span></div>" +
          "<div><b>" + (r.total - r.correct) + "</b><span>오답·미답</span></div>" +
          "<div><b>" + hms(r.spent) + "</b><span>소요 시간</span></div>" +
          "<div><b>" + pct(r.correct, r.total) + "%</b><span>정답률</span></div>" +
        "</div></div></div>";

    /* 과목/구간별 */
    html += '<div class="panel"><h3>' + (c.id === "jy" ? "구간별 정답률" : "과목별 정답률") +
      '<span class="sub">' + (c.id === "jy" ? "위험물기능사는 단일 과목·과락 없음" : "과목별 40점 미만이면 불합격") + "</span></h3>";
    e.subjects.forEach(function (s) {
      var p = r.per[s.id] || { ok: 0, n: 0 };
      var val = pct(p.ok, p.n);
      var cls = val >= 60 ? "" : val >= 40 ? "mid" : "low";
      html += '<div class="subject-row"><div class="name">' + esc(s.name) + "</div>" +
        '<div class="bar"><i class="' + cls + '" style="width:' + val + '%"></i></div>' +
        '<div class="val">' + val + "% <small>(" + p.ok + "/" + p.n + ")</small></div></div>";
    });
    if (c.pass.each && !r.subjPass) {
      html += '<div class="notice warn" style="margin-top:14px"><span class="ico">⚠️</span><div>과목별 40점 미만인 과목이 있어 평균 점수와 관계없이 불합격입니다.</div></div>';
    }
    html += "</div>";

    /* 액션 */
    html += '<div class="result-actions">' +
      '<button class="btn btn-primary" type="button" data-act="retry-round">같은 회차 다시 풀기</button>' +
      (r.wrongList.length ? '<button class="btn btn-dark" type="button" data-act="solve-wrong-list">틀린 ' + r.wrongList.length + "문항 다시 풀기</button>" : "") +
      '<button class="btn btn-outline" type="button" data-act="nav" data-view="wrong">오답노트 보기</button>' +
      '<button class="btn btn-outline" type="button" data-act="nav" data-view="rounds">회차 목록</button>' +
      '<button class="btn btn-ghost" type="button" data-act="nav" data-view="home">홈</button>' +
      "</div>";

    /* 문항별 해설 */
    html += '<div class="section-head"><div><h2>문항별 채점 · 해설</h2><p>틀린 문항은 자동으로 오답노트에 저장되었습니다.</p></div>' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="review-all">해설 모두 펼치기</button></div>';

    html += '<div id="reviewList">' + e.qs.map(function (q, i) {
      var picked = e.answers[i];
      var ok = picked === q.a - 1;
      var myAns = picked == null ? "미답" : (picked + 1) + "번";
      var subj = null;
      for (var k = 0; k < e.subjects.length; k++) if (e.subjects[k].id === subjOf(e, q)) subj = e.subjects[k];
      return '<div class="review-item ' + (ok ? "ok" : "ng") + ' collapsed" id="rev' + i + '">' +
        '<div class="review-head"><div class="q">' + (i + 1) + ". " + fmt(q.q) + "</div>" +
        '<span class="' + (ok ? "mark-ok" : "mark-ng") + '">' + (ok ? "정답" : "오답") + "</span></div>" +
        '<div class="review-src">' +
          '<span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
          (subj ? '<span class="tag subject">' + esc(subj.short || subj.name) + "</span>" : "") +
          (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") +
          (q.r ? '<span class="tag">정답률 ' + esc(q.r) + "</span>" : "") +
        "</div>" +
        '<div class="review-ans">내 답 <b>' + myAns + "</b> · 정답 <b>" + (q.a) + "번 " + esc(q.o[q.a - 1] || "") + "</b></div>" +
        '<div class="review-exp">' + (q.e ? fmt(q.e) : '<span style="color:var(--muted)">이 문항은 공개된 해설이 없습니다. 정답과 보기를 참고하세요.</span>') + "</div>" +
        '<button class="btn btn-outline btn-sm review-toggle" type="button" data-act="review-toggle" data-i="' + i + '">해설 보기</button>' +
        "</div>";
    }).join("") + "</div>";

    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 연습 */
  function renderPractice() {
    if (S.practice && S.practice.started) return renderPracticeCard();
    var c = CERT[S.cert];
    var html = navTabs("practice");
    html += '<div class="section-head"><div><h2>연습 모드</h2><p>범위를 고르고 한 문항씩 풉니다. 보기를 고르면 정답과 해설이 바로 나옵니다.</p></div></div>';

    html += '<div class="setup-grid">' +
      '<div class="setup-box"><h4>회차 범위</h4>' +
        '<p class="hint">전체 회차 또는 한 회차만 골라 풉니다.</p>' +
        '<div class="chips" data-group="round">' +
          '<button type="button" class="chip on" data-act="p-filter" data-group="round" data-value="all">전체 <span class="n">' + c.bank.length + "</span></button>" +
          c.rounds.map(function (r) {
            return '<button type="button" class="chip" data-act="p-filter" data-group="round" data-value="' + r.id + '">' +
              esc(r.short) + ' <span class="n">' + r.qs.length + "</span></button>";
          }).join("") +
        "</div></div>" +
      '<div class="setup-box"><h4>' + (c.id === "jy" ? "구간" : "과목") + " 범위</h4>" +
        '<p class="hint">' + (c.id === "jy" ? "문항 번호 20문항 단위 구간입니다." : "과목별로 골라 풉니다.") + "</p>" +
        '<div class="chips" data-group="subj">' +
          '<button type="button" class="chip on" data-act="p-filter" data-group="subj" data-value="all">전체</button>' +
          c.subjects.map(function (s) {
            return '<button type="button" class="chip" data-act="p-filter" data-group="subj" data-value="' + s.id + '">' + esc(s.short || s.name) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="setup-box" style="border:0;padding:12px 0 0;margin-top:6px"><h4>문항 상태</h4>' +
        '<div class="chips" data-group="scope">' +
          '<button type="button" class="chip on" data-act="p-filter" data-group="scope" data-value="all">전체 문항</button>' +
          '<button type="button" class="chip" data-act="p-filter" data-group="scope" data-value="wrong">오답만 (' + wrongCount(S.cert) + ")</button>" +
        "</div></div>" +
      "</div></div>" +
      '<div class="setup-actions"><button class="btn btn-primary btn-lg" type="button" data-act="p-start">연습 시작</button>' +
      '<span class="hint-inline" id="pCount"></span></div>';

    $main.innerHTML = html;
    S.practice = { started: false, filter: { round: "all", subj: "all", scope: "all" }, idx: 0, list: [], picked: {}, revealed: {} };
    updatePCount();
  }

  function updatePCount() {
    var p = S.practice; if (!p) return;
    var list = practiceList();
    var el = document.getElementById("pCount");
    if (el) el.textContent = list.length + "문항이 선택되었습니다.";
    p.preview = list;
  }

  function practiceList() {
    var c = CERT[S.cert], f = S.practice.filter;
    var w = wrongOf(S.cert);
    return c.bank.filter(function (q) {
      if (f.round !== "all" && q.rid !== f.round) return false;
      if (f.subj !== "all" && String(q.s) !== String(f.subj)) return false;
      if (f.scope === "wrong" && !w[q.qid]) return false;
      return true;
    });
  }

  function startPractice(qs, title) {
    if (!qs.length) { toast("조건에 맞는 문항이 없습니다."); return; }
    S.practice = S.practice || {};
    S.practice.started = true;
    S.practice.list = qs;
    S.practice.idx = 0;
    S.practice.picked = {};
    S.practice.revealed = {};
    S.practice.title = title || "연습";
    S.practice.correct = 0;
    S.practice.solved = 0;
    S.view = "practice";
    render();
  }

  function renderPracticeCard() {
    var p = S.practice, c = CERT[S.cert];
    if (p.idx >= p.list.length) return renderPracticeDone();
    var q = p.list[p.idx];
    var picked = p.picked[p.idx];
    var revealed = p.revealed[p.idx];
    var subj = null;
    for (var i = 0; i < c.subjects.length; i++) if (c.subjects[i].id === q.s) subj = c.subjects[i];

    var html = '<div class="practice-top">' +
      '<button class="btn btn-outline btn-sm" type="button" data-act="p-exit">← 범위 설정</button>' +
      '<div class="practice-progress">' + (p.idx + 1) + " / " + p.list.length + " · 정답 " + p.correct + " / 푼 문항 " + p.solved + "</div>" +
      "</div>";

    html += '<div class="q-card">' +
      '<div class="q-head"><div class="q-num"><b>' + (p.idx + 1) + '</b><span>/ ' + p.list.length + "</span></div>" +
      '<div class="q-tags"><span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
      (subj ? '<span class="tag subject">' + esc(subj.short || subj.name) + "</span>" : "") +
      (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") + "</div></div>" +
      '<p class="q-text">' + fmt(q.q) + "</p>" +
      '<div class="options">' + q.o.map(function (o, oi) {
        var cls = "option";
        if (revealed) {
          if (oi === q.a - 1) cls += " correct";
          else if (picked === oi) cls += " wrong";
        } else if (picked === oi) cls += " selected";
        return '<button type="button" class="' + cls + '" data-act="' + (revealed ? "noop" : "p-pick") + '" data-c="' + oi + '"' + (revealed ? " disabled" : "") + ">" +
          '<span class="mark">' + (oi + 1) + "</span><span>" + fmt(o) + "</span></button>";
      }).join("") + "</div>";

    if (revealed) {
      var ok = picked === q.a - 1;
      html += '<div class="answer-box ' + (ok ? "ok" : "ng") + '">' +
        '<div class="verdict">' + (ok ? "✔ 정답입니다" : "✕ 오답입니다") + "</div>" +
        '<div class="ans-line">정답 ' + q.a + "번 · " + esc(q.o[q.a - 1] || "") + (q.r ? " · 정답률 " + esc(q.r) : "") + "</div>" +
        '<div class="exp">' + (q.e ? fmt(q.e) : '<span style="color:var(--muted)">공개된 해설이 없는 문항입니다.</span>') + "</div></div>";
    }

    html += '<div class="q-nav"><div class="side">' +
      '<button class="btn btn-outline" type="button" data-act="p-prev"' + (p.idx === 0 ? " disabled" : "") + ">← 이전</button>" +
      "</div>" +
      '<div class="side">' +
      '<button class="btn btn-primary" type="button" data-act="p-next">' + (p.idx === p.list.length - 1 ? "마치고 결과 보기" : "다음 →") + "</button></div></div></div>";

    $main.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderPracticeDone() {
    var p = S.practice;
    var acc = p.solved ? Math.round((p.correct / p.solved) * 1000) / 10 : 0;
    var html = '<div class="result-hero">' +
      '<div class="score-ring" style="--pct:' + acc + ";--ring-color:#1f56d6\"><div class=\"inner\"><b>" + acc + "</b><span>정답률</span></div></div>" +
      '<div class="result-summary"><span class="result-badge pass">연습 완료</span>' +
      "<h2>" + p.list.length + "문항 연습을 마쳤습니다</h2>" +
      "<p>푼 문항 " + p.solved + " · 정답 " + p.correct + " · 오답 " + (p.solved - p.correct) + "</p>" +
      '<div class="result-actions">' +
        '<button class="btn btn-primary" type="button" data-act="p-restart">같은 범위 다시 풀기</button>' +
        '<button class="btn btn-outline" type="button" data-act="p-exit">범위 바꾸기</button>' +
        '<button class="btn btn-outline" type="button" data-act="nav" data-view="wrong">오답노트</button>' +
      "</div></div></div>";
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 오답노트 */
  function renderWrong(c) {
    var w = wrongOf(S.cert);
    var ids = Object.keys(w).sort(function (a, b) {
      return new Date(w[b].t) - new Date(w[a].t);
    });
    var html = navTabs("wrong");
    html += '<div class="section-head"><div><h2>오답노트</h2><p>' + esc(c.name) + "에서 틀린 문항 " + ids.length + "개 · 브라우저에만 저장됩니다.</p></div>" +
      (ids.length ? '<div style="display:flex;gap:8px"><button class="btn btn-dark btn-sm" type="button" data-act="solve-wrong-list">전체 다시 풀기</button>' +
      '<button class="btn btn-danger btn-sm" type="button" data-act="wrong-clear">전체 삭제</button></div>' : "") + "</div>";

    if (!ids.length) {
      html += '<div class="empty-state"><div class="big">🔁</div><h3>오답노트가 비어 있습니다</h3>' +
        "<p>모의고사를 풀면 틀린 문항이 여기에 자동으로 쌓입니다.</p>" +
        '<div style="margin-top:18px"><button class="btn btn-primary" type="button" data-act="nav" data-view="rounds">기출 회차 풀러 가기</button></div></div>';
    } else {
      html += ids.map(function (qid) {
        var q = findQ(S.cert, qid);
        if (!q) return "";
        return '<div class="note-item">' +
          '<div class="meta"><span class="tag src-round">' + esc(q.roundLabel) + " 기출</span>" +
          (q.l ? '<span class="tag law">법령·수치 참고</span>' : "") +
          '<span class="tag">' + w[qid].c + "회 틀림</span>" +
          '<span class="tag">' + esc(dayLabel(w[qid].t)) + "</span></div>" +
          '<div class="qtext">' + (q.n) + ". " + fmt(q.q) + "</div>" +
          '<div class="review-ans">정답 <b>' + q.a + "번 " + esc(q.o[q.a - 1] || "") + "</b></div>" +
          '<div class="row"><div style="display:flex;gap:8px">' +
            '<button class="btn btn-outline btn-sm" type="button" data-act="wrong-open" data-qid="' + esc(qid) + '">문항 풀기</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="wrong-del" data-qid="' + esc(qid) + '">삭제</button>' +
          "</div></div></div>";
      }).join("");
    }
    $main.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 암기표 */
  function renderMemo(c) {
    var notes = (window.CC_NOTES || {})[c.id] || [];
    var idx = Math.min(S.memo[c.id] || 0, notes.length - 1);
    var html = navTabs("memo");
    html += '<div class="section-head"><div><h2>핵심 암기표</h2><p>' +
      (c.id === "jy" ? "유별 지정수량·성질·소화방법·시설 수치를 시험 직전에 훑습니다." : "기기분석·적정·분광법·통계 공식을 시험 직전에 훑습니다.") +
      "</p></div></div>";
    if (!notes.length) { $main.innerHTML = html + '<div class="empty-state"><h3>암기표를 불러오지 못했습니다</h3></div>'; return; }
    html += '<div class="tabs memo-tabs">' + notes.map(function (n, i) {
      return '<button type="button" class="tab' + (i === idx ? " on" : "") + '" data-act="memo-tab" data-i="' + i + '">' + esc(n.title) + "</button>";
    }).join("") + "</div>";
    html += '<div id="memoBody">' + renderNote(notes[idx]) + "</div>";
    $main.innerHTML = html;
  }

  function renderNote(n) {
    var html = "";
    if (n.lead) html += '<p class="memo-lead">' + n.lead + "</p>";
    (n.blocks || []).forEach(function (b) {
      if (b.type === "table") {
        html += '<div class="table-wrap"' + (b.title ? "" : "") + ">";
        html += "<table class=\"memo\">";
        if (b.caption) html += "<caption>" + b.caption + "</caption>";
        html += "<thead><tr>" + b.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>";
        html += b.rows.map(function (r) {
          return "<tr" + (r.cls ? ' class="' + r.cls + '"' : "") + ">" +
            (Array.isArray(r) ? r : r.cells).map(function (cell, i) {
              if (typeof cell === "object" && cell !== null) {
                return "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.t + "</td>";
              }
              return "<td" + (i === 0 ? ' class="cls"' : "") + ">" + cell + "</td>";
            }).join("") + "</tr>";
        }).join("");
        html += "</tbody></table></div>";
        if (b.note) html += '<p class="memo-note">' + b.note + "</p>";
      } else if (b.type === "formula") {
        if (b.title) html += "<h4 style=\"margin:18px 0 6px;font-size:14px\">" + b.title + "</h4>";
        html += '<div class="formula">' + esc(b.text) + "</div>";
      } else if (b.type === "cards") {
        html += '<div class="memo-grid2">' + b.items.map(function (it) {
          return '<div class="memo-card"><h4>' + it.title + '</h4><ul class="tight">' +
            it.list.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>";
      } else if (b.type === "html") {
        html += b.html;
      }
    });
    return html;
  }

  /* ---------------------------------------------------------------- 이벤트 */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) return;
    var act = el.getAttribute("data-act");

    switch (act) {
      case "cert": setCert(el.getAttribute("data-cert")); return;
      case "nav": go(el.getAttribute("data-view")); return;

      case "start-round": startRound(el.getAttribute("data-round")); return;
      case "mock-start": startMock(el.getAttribute("data-mode")); return;
      case "mock-wrong": startWrongExam(); return;
      case "retry-round": {
        var rid = S.result && S.result.exam ? S.result.exam.qs[0].rid : null;
        if (rid) startRound(rid); else go("rounds");
        return;
      }
      case "solve-wrong-list": {
        var list = (S.result && S.result.wrongList) ? S.result.wrongList.slice() : null;
        if (!list) {
          var w = wrongOf(S.cert);
          list = Object.keys(w).map(function (q) { return findQ(S.cert, q); }).filter(Boolean);
        }
        if (!list.length) { toast("다시 풀 문항이 없습니다."); return; }
        S.practice = { started: false };
        startPractice(shuffle(list), "틀린 문항 다시 풀기");
        return;
      }

      case "exam-pick": pickAnswer(Number(el.getAttribute("data-c"))); return;
      case "exam-prev": if (S.exam.idx > 0) { S.exam.idx--; renderExam(); } return;
      case "exam-next": if (S.exam.idx < S.exam.qs.length - 1) { S.exam.idx++; renderExam(); } return;
      case "exam-jump": S.exam.idx = Number(el.getAttribute("data-i")); renderExam(); closeOmr(); return;
      case "exam-flag": S.exam.flags[S.exam.idx] = !S.exam.flags[S.exam.idx]; renderExam(); return;
      case "exam-clear": delete S.exam.answers[S.exam.idx]; renderExam(); return;
      case "exam-submit": submitExam(false); return;
      case "omr-open": openOmr(); return;
      case "omr-close": closeOmr(); return;

      case "review-toggle": toggleReview(Number(el.getAttribute("data-i"))); return;
      case "review-all": {
        var items = $$(".review-item");
        var anyClosed = items.some(function (it) { return it.classList.contains("collapsed"); });
        items.forEach(function (it) {
          it.classList.toggle("collapsed", !anyClosed);
          var btn = $(".review-toggle", it);
          if (btn) btn.textContent = anyClosed ? "해설 접기" : "해설 보기";
        });
        el.textContent = anyClosed ? "해설 모두 접기" : "해설 모두 펼치기";
        return;
      }

      case "p-filter": {
        var g = el.getAttribute("data-group"), v = el.getAttribute("data-value");
        $$('[data-act="p-filter"][data-group="' + g + '"]').forEach(function (b) { b.classList.remove("on"); });
        el.classList.add("on");
        S.practice.filter[g] = v;
        updatePCount();
        return;
      }
      case "p-start": {
        var lst = practiceList();
        if (!lst.length) { toast("조건에 맞는 문항이 없습니다."); return; }
        startPractice(lst, "연습");
        return;
      }
      case "p-pick": {
        var p = S.practice;
        if (p.revealed[p.idx]) return;
        p.picked[p.idx] = Number(el.getAttribute("data-c"));
        p.revealed[p.idx] = true;
        p.solved++;
        var q = p.list[p.idx];
        if (p.picked[p.idx] === q.a - 1) p.correct++;
        else addWrong(S.cert, q.qid);
        renderPracticeCard();
        return;
      }
      case "p-next": {
        var pp = S.practice;
        if (!pp.revealed[pp.idx]) { toast("보기를 먼저 선택하세요."); return; }
        if (pp.idx < pp.list.length - 1) { pp.idx++; renderPracticeCard(); }
        else { S.view = "practice"; renderPracticeDone(); }
        return;
      }
      case "p-prev": if (S.practice.idx > 0) { S.practice.idx--; renderPracticeCard(); } return;
      case "p-exit": S.practice = null; renderPractice(); return;
      case "p-restart": {
        var old = S.practice;
        startPractice(old.list.slice(), old.title);
        return;
      }

      case "wrong-open": {
        var qq = findQ(S.cert, el.getAttribute("data-qid"));
        if (qq) { S.practice = { started: false }; startPractice([qq], "오답 문항"); }
        return;
      }
      case "wrong-del": delWrong(S.cert, el.getAttribute("data-qid")); renderWrong(CERT[S.cert]); return;
      case "wrong-clear":
        modal({
          title: "오답노트를 모두 삭제할까요?", body: esc(CERT[S.cert].name) + "의 오답 기록 " + wrongCount(S.cert) + "개가 지워집니다. 되돌릴 수 없습니다.",
          ok: "모두 삭제", danger: true,
          onOk: function () { clearWrong(S.cert); renderWrong(CERT[S.cert]); toast("오답노트를 비웠습니다."); }
        });
        return;

      case "memo-tab": {
        var i = Number(el.getAttribute("data-i"));
        S.memo[S.cert] = i;
        renderMemo(CERT[S.cert]);
        return;
      }
      case "modal-close": closeModal(); return;
      case "noop": return;
    }
  });

  function toggleReview(i) {
    var it = document.getElementById("rev" + i);
    if (!it) return;
    var collapsed = it.classList.toggle("collapsed");
    var btn = $(".review-toggle", it);
    if (btn) btn.textContent = collapsed ? "해설 보기" : "해설 접기";
  }
  function openOmr() {
    var p = document.getElementById("omrPanel"), b = $(".omr-backdrop");
    if (p) p.classList.add("open");
    if (b) b.classList.add("show");
  }
  function closeOmr() {
    var p = document.getElementById("omrPanel"), b = $(".omr-backdrop");
    if (p) p.classList.remove("open");
    if (b) b.classList.remove("show");
  }

  document.addEventListener("keydown", function (ev) {
    if (!S.exam || S.exam.done) return;
    if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
    if (ev.key === "ArrowRight") { if (S.exam.idx < S.exam.qs.length - 1) { S.exam.idx++; renderExam(); } }
    else if (ev.key === "ArrowLeft") { if (S.exam.idx > 0) { S.exam.idx--; renderExam(); } }
    else if (/^[1-4]$/.test(ev.key)) { pickAnswer(Number(ev.key) - 1); }
  });

  /* ---------------------------------------------------------------- 시작 */
  document.getElementById("brandBtn").addEventListener("click", function () { go("home"); });
  document.getElementById("homeBtn").addEventListener("click", function () { go("home"); });

  var saved = store(LS_CERT);
  S.cert = (saved === "jy" || saved === "ry") ? saved : "jy";
  render();
})();
