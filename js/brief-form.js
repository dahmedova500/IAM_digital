(() => {
  const form = document.querySelector("[data-brief-form]");
  const success = document.querySelector("[data-brief-success]");
  if (!form || !success) return;

  const fields = Array.from(form.querySelectorAll("[data-required]"));
  const messages = {
    name: "Как к вам обращаться?",
    instagram: "Нужен ник в Instagram",
    sphere: "Укажите сферу",
    need: "Выберите вариант",
    contact: "Куда написать?",
  };

  const clearErrors = () => {
    fields.forEach((field) => {
      const wrap = field.closest(".form-field");
      if (wrap) wrap.classList.remove("is-invalid");
    });
  };

  const validate = () => {
    let ok = true;
    clearErrors();
    fields.forEach((field) => {
      const value = String(field.value || "").trim();
      const wrap = field.closest(".form-field");
      if (!value) {
        ok = false;
        if (wrap) {
          wrap.classList.add("is-invalid");
          const err = wrap.querySelector(".form-error");
          if (err && messages[field.name]) err.textContent = messages[field.name];
        }
      }
    });
    return ok;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) {
      const first = form.querySelector(".form-field.is-invalid input, .form-field.is-invalid select, .form-field.is-invalid textarea");
      if (first) first.focus();
      return;
    }
    form.hidden = true;
    success.classList.add("is-visible");
    success.focus();
  });

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      const wrap = field.closest(".form-field");
      if (wrap) wrap.classList.remove("is-invalid");
    });
    field.addEventListener("change", () => {
      const wrap = field.closest(".form-field");
      if (wrap) wrap.classList.remove("is-invalid");
    });
  });

  const constellation = document.querySelector("[data-constellation]");
  const sky = document.querySelector("[data-contact-sky]");
  if (constellation) constellation.classList.add("is-on");
  if (sky) sky.classList.add("is-on");
})();
