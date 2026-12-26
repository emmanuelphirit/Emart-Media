/* Emart Digital Media: menu, service selection and enquiry sending */
(function () {
  "use strict";

  const SEND_TIMEOUT_MS = 20000;

  const byId = (id) => document.getElementById(id);

  byId("year").textContent = Math.max(2026, new Date().getFullYear());

  /* ── Mobile menu ── */
  const toggle = document.querySelector(".menu-toggle");
  const nav = byId("site-nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };
  const menuQuery = window.matchMedia("(max-width: 760px)");
  const syncMenu = () => { toggle.hidden = !menuQuery.matches; setMenu(false); };
  menuQuery.addEventListener("change", syncMenu);
  syncMenu();
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });

  /* ── Service selection ── */
  const form = byId("enquiry-form");
  if (!form) return;
  const { mode, email: EMAIL, success: SUCCESS } = form.dataset;
  const WHATSAPP_URL = "https://wa.me/" + form.dataset.whatsapp;
  const status = byId("form-status");
  const selection = byId("selection");
  const emptySelection = selection.textContent;
  const boxes = [...form.querySelectorAll('input[name="services[]"]')];
  const enquireLinks = [...document.querySelectorAll("[data-service]")];
  const chosen = () => boxes.filter((box) => box.checked);

  // Keep the summary, category counts and catalogue links in step with the checkboxes.
  function syncSelection() {
    const picked = chosen();
    selection.textContent = picked.length
      ? "Selected: " + picked.map((box) => box.value + " (" + box.dataset.price + ")").join(", ")
      : emptySelection;

    form.querySelectorAll(".picker-group").forEach((group) => {
      const count = group.querySelectorAll("input:checked").length;
      group.querySelector(".picker-count").textContent = count ? count + " selected" : "";
    });

    enquireLinks.forEach((link) => {
      const label = link.querySelector(".enquire-label");
      if (!label) return;
      const on = picked.some((box) => box.value === link.dataset.service);
      link.classList.toggle("is-selected", on);
      label.textContent = on ? "Selected" : "Enquire";
    });

    if (picked.length) setError("services", "");
  }

  form.addEventListener("change", (event) => { if (event.target.name === "services[]") syncSelection(); });

  // The link still jumps to #order by itself; this ticks the matching service on the way.
  enquireLinks.forEach((link) => link.addEventListener("click", () => {
    const box = boxes.find((item) => item.value === link.dataset.service);
    if (!box) return;
    box.checked = true;
    const group = box.closest("details");
    if (group) group.open = true;
    syncSelection();
    setTimeout(() => byId("services-legend").focus({ preventScroll: true }), 0);
  }));

  /* ── Validation ── */
  const fields = {
    services: { error: byId("services-error"), focus: () => form.querySelector(".picker-group summary"),
      check: () => chosen().length ? "" : "Choose at least one service." },
    fname: { check: (v) => v ? "" : "Enter your full name." },
    fphone: { check: (v) => {
      if (!v) return "Enter a phone or WhatsApp number.";
      const digits = v.replace(/\D/g, "").length;
      return /^[+\d\s().-]+$/.test(v) && digits >= 9 && digits <= 15 ? "" : "Enter a full phone number, for example 0977 123 456.";
    } },
    femail: { check: (v) => !v || /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v) ? "" : "Enter a full email address, for example name@example.com." },
  };

  function setError(key, message) {
    const error = byId(key + "-error");
    error.textContent = message;
    error.hidden = !message;
    if (key !== "services") {
      if (message) byId(key).setAttribute("aria-invalid", "true");
      else byId(key).removeAttribute("aria-invalid");
    }
  }

  const checkField = (key) => fields[key].check(key === "services" ? "" : byId(key).value.trim());

  function validate() {
    let first = null;
    Object.keys(fields).forEach((key) => {
      const message = checkField(key);
      setError(key, message);
      if (message && !first) first = key === "services" ? fields.services.focus() : byId(key);
    });
    if (first) { clearStatus(); first.focus(); }
    return !first;
  }

  // Clear an error as soon as the visitor fixes it.
  ["fname", "fphone", "femail"].forEach((key) => byId(key).addEventListener("input", () => {
    if (byId(key).hasAttribute("aria-invalid") && !checkField(key)) setError(key, "");
  }));

  /* ── Status messages ── */
  function clearStatus() { status.className = "form-status"; status.replaceChildren(); }

  function showStatus(type, title, text, links) {
    clearStatus();
    if (type) status.classList.add("is-" + type);
    const heading = document.createElement("strong");
    heading.textContent = title;
    const body = document.createElement("p");
    body.textContent = text + " ";
    (links || []).forEach(([label, href], index) => {
      const link = document.createElement("a");
      link.textContent = label;
      link.href = href;
      if (href.startsWith("https:")) { link.target = "_blank"; link.rel = "noopener"; }
      if (index) body.append(" or ");
      body.append(link);
    });
    if (links) body.append(".");
    status.append(heading, body);
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: "nearest" });
  }

  /* ── WhatsApp and email routes ── */
  function buildMessage() {
    const value = (id) => byId(id).value.trim();
    const lines = ["Hello Emart Digital Media,", "", "I would like to make an enquiry.", "", "Services:"];
    chosen().forEach((box) => lines.push("- " + box.value + " (" + box.dataset.price + ")"));
    lines.push("", "Name: " + value("fname"), "Phone/WhatsApp: " + value("fphone"));
    if (value("femail")) lines.push("Email: " + value("femail"));
    if (value("fbiz")) lines.push("Business/brand: " + value("fbiz"));
    if (value("fnotes")) lines.push("", "Project details:", value("fnotes"));
    if (value("fhow")) lines.push("", "Heard about you via: " + value("fhow"));
    return lines.join("\n");
  }
  const whatsappLink = () => WHATSAPP_URL + "?text=" + encodeURIComponent(buildMessage());
  const emailLink = () => "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Design enquiry for Emart Digital Media") +
    "&body=" + encodeURIComponent(buildMessage().replace(/\n/g, "\r\n"));

  // These only open another app, so the wording never claims the message was sent.
  byId("send-whatsapp").addEventListener("click", () => {
    if (!validate()) return;
    const url = whatsappLink();
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    showStatus("", "Finish in WhatsApp", "Your enquiry is not sent until you press send in WhatsApp. If it did not open,", [["open WhatsApp here", url]]);
  });
  byId("send-email").addEventListener("click", () => {
    if (!validate()) return;
    const url = emailLink();
    showStatus("", "Finish in your email app", "Your enquiry is not sent until you press send there. If nothing opened, write to", [[EMAIL, url]]);
    window.location.href = url;
  });
  byId("send-alternatives").hidden = false;

  /* ── Netlify Forms route ── */
  const sendButton = byId("send-form");
  let sending = false;
  form.noValidate = true; // Inline messages replace the browser's own bubbles.

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || !validate()) return;
    if (mode !== "netlify") { byId("send-whatsapp").click(); return; }

    sending = true;
    sendButton.setAttribute("aria-disabled", "true");
    sendButton.textContent = "Sending…";
    clearStatus();
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), SEND_TIMEOUT_MS);

    try {
      const response = await fetch(window.location.pathname, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
        signal: abort.signal,
      });
      if (!response.ok) throw new Error("Form rejected with status " + response.status);
      form.reset();
      form.querySelectorAll("details").forEach((group) => { group.open = false; });
      syncSelection();
      showStatus("success", "Enquiry sent", SUCCESS);
    } catch (error) {
      // Nothing is cleared, so the visitor can retry or use another route.
      showStatus("error", "We could not confirm your enquiry was sent", "Your details are still in the form. Please try again, or send them by",
        [["WhatsApp", whatsappLink()], ["email", emailLink()]]);
    } finally {
      clearTimeout(timer);
      sending = false;
      sendButton.removeAttribute("aria-disabled");
      sendButton.textContent = "Send enquiry";
    }
  });

  // A service chosen on the Services page arrives in the address.
  const wanted = new URLSearchParams(window.location.search).get("service");
  const preselected = boxes.find((box) => box.value === wanted);
  if (preselected) {
    preselected.checked = true;
    const group = preselected.closest("details");
    if (group) group.open = true;
  }

  // Browsers may restore ticked boxes after a reload or back navigation.
  syncSelection();
  window.addEventListener("pageshow", syncSelection);
})();
