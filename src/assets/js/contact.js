/* Contact form: accessible validation and real submission to a configured
   HTTPS endpoint (e.g. an approved form service). Client-side checks are only
   for convenience — the receiving service must validate and filter spam.
   Success is shown only after the service confirms receipt. */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

export function initContact() {
  const form = document.querySelector("[data-contact-form]");
  const endpoint = form.getAttribute("action");
  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector('button[type="submit"]');
  const phone = form.elements.phone;
  const phoneOptional = form.querySelector("[data-phone-optional]");
  const msg = (k) => form.dataset[`msg${k.charAt(0).toUpperCase()}${k.slice(1)}`];

  const wantsPhone = () => form.elements.preferred_contact.value === "phone";
  const syncPhone = () => {
    phone.required = wantsPhone();
    phoneOptional.hidden = wantsPhone();
  };
  form.querySelectorAll('[name="preferred_contact"]').forEach((r) => r.addEventListener("change", syncPhone));
  syncPhone();

  const setError = (name, text) => {
    const field = form.elements[name];
    const out = form.querySelector(`[data-error-for="${name}"]`);
    if (out) out.textContent = text || "";
    if (field && field.setAttribute) field.setAttribute("aria-invalid", text ? "true" : "false");
    return !text;
  };

  const checks = {
    name: (f) => (f.name.value.trim() ? "" : msg("required")),
    email: (f) => (!f.email.value.trim() ? msg("required") : EMAIL.test(f.email.value.trim()) ? "" : msg("email")),
    phone: (f) => (wantsPhone() && !f.phone.value.trim() ? msg("phoneRequired") : f.phone.value.trim() && !PHONE.test(f.phone.value.trim()) ? msg("phone") : ""),
    message: (f) => (f.message.value.trim() ? "" : msg("required")),
    privacy_ack: (f) => (f.privacy_ack.checked ? "" : msg("privacy")),
  };

  const validate = () => {
    let first = null;
    for (const [k, check] of Object.entries(checks)) {
      const v = check(form.elements);
      setError(k, v);
      if (v && !first) first = k;
    }
    return first;
  };

  // Re-check a field as soon as the visitor corrects it.
  const recheck = (e) => {
    const n = e.target.name;
    if (checks[n] && e.target.getAttribute("aria-invalid") === "true") setError(n, checks[n](form.elements));
  };
  form.addEventListener("input", recheck);
  form.addEventListener("change", recheck);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!endpoint) return;
    status.className = "form-status";
    status.textContent = "";
    const first = validate();
    if (first) {
      status.className = "form-status notice";
      status.textContent = msg("summary");
      const el = form.elements[first];
      (el.length ? el[0] : el).focus();
      return;
    }

    const data = new FormData(form);
    submit.disabled = true;
    const label = submit.textContent;
    submit.textContent = msg("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      syncPhone();
      status.className = "form-status notice notice--success";
      status.textContent = msg("success");
    } catch (err) {
      status.className = "form-status notice";
      status.textContent = msg("failure");
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });
}
