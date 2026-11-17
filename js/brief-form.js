(() => {
  const form = document.querySelector("[data-brief-form]");
  const success = document.querySelector("[data-brief-success]");
  if (!form || !success) return;

  const fields = Array.from(form.querySelectorAll("[data-required]"));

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
      let invalid = !value;
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        invalid = true;
      }
      if (invalid) {
        ok = false;
        if (wrap) wrap.classList.add("is-invalid");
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

    // Заглушка отправки — без бэкенда
    form.hidden = true;
    success.classList.add("is-visible");
    success.focus();
  });

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      const wrap = field.closest(".form-field");
      if (wrap) wrap.classList.remove("is-invalid");
    });
  });
})();
