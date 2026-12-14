// index.html: create a room, then show code, QR, live status, Start, and the host's result.
// The host seat token lives in localStorage of this browser only (never in a URL), for at most 12 hours.
(function (root) {
  "use strict";
  const CBR = root.CBR;
  const { $, setText, show, clear, drawQr, wireCopy, makePoller, initLang, renderStatusPanel, setStatusLine, statusKind } = CBR.ui;
  const core = CBR.core;
  const STORE_KEY = "cbr.host.v1";
  const MAX_AGE_MS = 12 * 60 * 60 * 1000;

  let host = null; // { code, seat, seat_id, title, join_url, base, saved_at }
  let lastStatus = null;
  let lastStatusKey = null;
  let result = null; // { for_you, shared, contact }
  let resultFinal = false;
  let resultExpired = false; // GET /seat/result said result_expired (60 minutes after close)
  let poller = null;
  let createError = null; // { key, detail }
  let fieldErrors = {};

  // ---- storage ----
  function loadHost() {
    try {
      const v = JSON.parse(root.localStorage.getItem(STORE_KEY) || "null");
      if (!v || typeof v.seat !== "string" || typeof v.saved_at !== "number") return null;
      if (!core.normalizeCode(String(v.code)) || v.base !== CBR.config.BASE || Date.now() - v.saved_at > MAX_AGE_MS) {
        root.localStorage.removeItem(STORE_KEY);
        return null;
      }
      return v;
    } catch {
      return null;
    }
  }

  function saveHost(v) {
    try {
      root.localStorage.setItem(STORE_KEY, JSON.stringify(v));
    } catch { /* storage blocked: the room still works until the page is closed */ }
  }

  function forgetHost() {
    try {
      root.localStorage.removeItem(STORE_KEY);
    } catch { /* ignore */ }
  }

  // ---- create form ----
  const FIELDS = { title: "f-title", goal: "f-goal", host_name: "f-name", max_participants: "f-max", template: null };

  function showFieldErrors(errors) {
    for (const [field, id] of Object.entries(FIELDS)) {
      const errId = id ? id + "-err" : "f-template-err";
      const errNode = $(errId);
      const e = errors[field];
      if (e) {
        setText(errNode, CBR.t(e.key, { max: e.max }));
        show(errNode, true);
        if (id) $(id).setAttribute("aria-invalid", "true");
      } else {
        show(errNode, false);
        if (id) $(id).removeAttribute("aria-invalid");
      }
    }
  }

  function readForm() {
    const f = $("create-form");
    const tpl = f.querySelector('input[name="template"]:checked');
    return {
      title: $("f-title").value,
      goal: $("f-goal").value,
      template: tpl ? tpl.value : "",
      host_name: $("f-name").value,
      max_participants: $("f-max").value,
    };
  }

  function renderCreateError() {
    const msg = $("create-msg");
    const det = $("create-detail");
    if (!createError) {
      show(msg, false);
      show(det, false);
      return;
    }
    setStatusLine(msg, createError.key, "error");
    show(msg, true);
    if (createError.detail) {
      setText(det, CBR.t("server_detail", { detail: createError.detail }));
      show(det, true);
    } else show(det, false);
  }

  async function onCreate(ev) {
    ev.preventDefault();
    const v = core.validateCreate(readForm());
    fieldErrors = v.errors;
    showFieldErrors(fieldErrors);
    if (!v.ok) {
      createError = { key: "err_form" };
      renderCreateError();
      const first = Object.keys(FIELDS).find((k) => v.errors[k]);
      const id = first && FIELDS[first];
      if (id) $(id).focus();
      return;
    }
    const btn = $("create-btn");
    btn.disabled = true;
    btn.textContent = CBR.t("creating");
    createError = null;
    renderCreateError();
    const res = await CBR.api.createRoom(v.body);
    btn.disabled = false;
    btn.textContent = CBR.t("btn_create");
    const d = res.data || {};
    if (!res.ok || typeof d.code !== "string" || typeof d.host_seat !== "string" || !core.normalizeCode(d.code)) {
      const key = res.ok ? "e_unexpected" : core.errorKey(res);
      // Only validation errors carry a useful field name; the server never echoes the value (DESIGN section 3).
      const detail = !res.ok && res.status === 400 && d.error && typeof d.error.message === "string" ? d.error.message.slice(0, 200) : null;
      createError = { key, detail };
      renderCreateError();
      return;
    }
    host = {
      code: core.normalizeCode(d.code),
      seat: d.host_seat,
      seat_id: typeof d.host_seat_id === "string" ? d.host_seat_id : null,
      title: v.body.title,
      template: v.body.template,
      join_url: typeof d.join_url === "string" ? d.join_url : null,
      base: CBR.config.BASE,
      saved_at: Date.now(),
    };
    saveHost(host);
    enterRoom();
  }

  // ---- room view ----
  function enterRoom() {
    lastStatus = null;
    lastStatusKey = "st_loading";
    result = null;
    resultFinal = false;
    resultExpired = false;
    show($("create-view"), false);
    show($("room-view"), true);
    renderRoomStatic();
    renderStatus();
    renderResult();
    if (poller) poller.stop();
    poller = makePoller(pollOnce);
    poller.start();
  }

  function joinLink() {
    return core.joinUrl(root.location, host.join_url, host.code);
  }

  function renderRoomStatic() {
    setText($("room-title"), (lastStatus && typeof lastStatus.title === "string" && lastStatus.title) || host.title || "");
    setText($("room-code"), core.formatCode(host.code));
    const link = joinLink();
    const a = $("join-link");
    a.href = link;
    setText(a, link);
    $("guest-view").href = "join.html?code=" + encodeURIComponent(host.code);
    drawQr($("join-qr"), link, CBR.t("scan_to_join") + " " + core.formatCode(host.code));
  }

  async function pollOnce() {
    const res = await CBR.api.roomStatus(host.code);
    if (res.network) {
      lastStatusKey = "st_unreachable";
      renderStatus();
      throw new Error("unreachable"); // poller backs off and keeps trying
    }
    if (!res.ok) {
      lastStatusKey = core.errorKey(res);
      renderStatus();
      if (res.status === 404) return "stop";
      throw new Error("status " + res.status);
    }
    lastStatus = res.data || {};
    const desc = core.describeStatus(lastStatus, Date.now());
    lastStatusKey = desc.key;
    if (typeof lastStatus.title === "string") setText($("room-title"), lastStatus.title);
    if (lastStatus.state === "closing" || lastStatus.state === "closed") await fetchResult(lastStatus.state === "closed");
    renderStatus();
    renderResult();
    if (lastStatus.state === "closed" && resultFinal) return "stop";
    return undefined;
  }

  async function fetchResult(closed) {
    if (resultFinal) return;
    const res = await CBR.api.seatResult(host.seat);
    if (!res.ok) {
      if (res.status === 401) {
        resultFinal = closed; // no key: nothing more to fetch
        lastStatusKey = "e_unauthorized";
      }
      return;
    }
    if (res.data && res.data.result_expired === true) {
      // A result fetched earlier stays visible in this tab; only a tab without one shows the expired line.
      resultExpired = !result;
      resultFinal = true;
      return;
    }
    const r = res.data && res.data.result;
    if (r && typeof r === "object") {
      result = {
        for_you: typeof r.for_you === "string" ? r.for_you : "",
        shared: typeof r.shared === "string" ? r.shared : "",
        contact: typeof r.contact === "string" ? r.contact : "",
      };
      resultFinal = true;
    } else if (closed) {
      resultFinal = true; // closed without a result for this seat
    }
  }

  /** The EU AI Act note shows for shortlist rooms: the chosen template on the form, the room's template in the room view. */
  function renderShortlistNote() {
    let tpl;
    if (host) tpl = (lastStatus && lastStatus.template) || host.template;
    else {
      const r = $("create-form").querySelector('input[name="template"]:checked');
      tpl = r ? r.value : "";
    }
    show($("shortlist-note"), tpl === "shortlist");
  }

  function renderStatus() {
    renderShortlistNote();
    if (!host) return;
    const key = lastStatusKey || "st_loading";
    setStatusLine($("room-status"), key, statusKind(key));
    if (lastStatus) renderStatusPanel("host", lastStatus);
    const btn = $("start-btn");
    const canStart = core.canStart(lastStatus) && key !== "st_unreachable";
    btn.disabled = !canStart || btn.dataset.busy === "1";
    const hint = core.startHintKey(lastStatus);
    setText($("start-hint"), hint ? CBR.t(hint) : "");
    show($("start-btn").parentElement, !lastStatus || lastStatus.state === "open");
  }

  function setResultText(node, text) {
    // Line breaks are kept by CSS (white-space: pre-wrap); the text itself is a text node.
    node.textContent = text;
  }

  function renderResult() {
    const st = lastStatus && lastStatus.state;
    const visible = st === "running" || st === "closing" || st === "closed";
    show($("result-panel"), visible);
    if (!visible) return;
    const has = !!result;
    show($("result-waiting"), !has && st !== "closed");
    show($("result-for-you-box"), has && !!result.for_you);
    show($("result-shared-box"), has && !!result.shared);
    show($("result-contact-box"), has && !!result.contact);
    if (has) {
      setResultText($("result-for-you"), result.for_you);
      setResultText($("result-shared"), result.shared);
      setResultText($("result-contact"), result.contact);
    }
    show($("result-none"), !has && st === "closed" && resultFinal && !resultExpired);
    show($("result-expired"), !has && resultExpired);
  }

  async function onStart() {
    const btn = $("start-btn");
    btn.dataset.busy = "1";
    btn.disabled = true;
    btn.textContent = CBR.t("starting");
    const res = await CBR.api.startRoom(host.code, host.seat);
    btn.dataset.busy = "0";
    btn.textContent = CBR.t("btn_start");
    const msg = $("start-msg");
    if (res.ok) {
      setStatusLine(msg, "start_done", "ok");
      show(msg, true);
      CBR.ui.announce(CBR.t("start_done"));
    } else {
      setStatusLine(msg, core.errorKey(res), "error");
      show(msg, true);
    }
    poller.now();
  }

  function leaveRoom() {
    if (poller) poller.stop();
    forgetHost();
    host = null;
    lastStatus = null;
    clear($("join-qr"));
    show($("room-view"), false);
    show($("create-view"), true);
    show($("start-msg"), false);
    renderShortlistNote();
    $("f-title").focus();
  }

  function rerender() {
    renderCreateError();
    if (host) {
      renderRoomStatic();
      renderStatus();
      renderResult();
      const m = $("start-msg");
      if (!m.hidden && m.dataset.key) setStatusLine(m, m.dataset.key, m.className.includes("error") ? "error" : "ok");
    }
    showFieldErrors(fieldErrors); // re-translate visible field errors
  }

  function init() {
    initLang(rerender);
    $("create-form").addEventListener("submit", onCreate);
    $("create-form").addEventListener("change", renderShortlistNote);
    $("start-btn").addEventListener("click", onStart);
    $("new-room").addEventListener("click", leaveRoom);
    wireCopy($("copy-join"), () => joinLink());
    host = loadHost();
    if (host) enterRoom();
    else renderShortlistNote();
  }

  init();
})(globalThis);
