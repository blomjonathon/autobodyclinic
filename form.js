// Contact and appointment forms.
// Until a form has an `action` (e.g. a Formspree or Netlify Forms endpoint),
// submitting it opens the visitor's email app with the message filled in,
// addressed to the shop. Once `action` is set, the form posts normally.
document.querySelectorAll("form[data-mailto]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    if (form.getAttribute("action")) return;

    event.preventDefault();
    if (!form.reportValidity()) return;

    const honeypot = form.querySelector(".hp-field input");
    if (honeypot && honeypot.value) return;

    const lines = [];
    form.querySelectorAll("[data-label]").forEach((field) => {
      const value = field.value.trim();
      if (value) lines.push(`${field.dataset.label}: ${value}`);
    });

    const subjectField = form.querySelector('[name="subject"]');
    const subject = (subjectField && subjectField.value.trim()) || form.dataset.subject;

    window.location.href =
      `mailto:${form.dataset.mailto}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(lines.join("\n\n"))}`;

    const status = form.querySelector(".form-status");
    if (status) status.hidden = false;
  });
});
