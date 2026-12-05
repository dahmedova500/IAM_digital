(function () {
  var params = new URLSearchParams(window.location.search);
  var slug = params.get("s") || "";
  var catalog = window.IAM_SERVICES || {};
  var service = catalog[slug];

  if (!service) {
    window.location.replace("services.html");
    return;
  }

  if (service.redirect) {
    window.location.replace(service.redirect);
    return;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.title = service.title + " — IAM. design bureau";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute(
      "content",
      service.title + ". " + (service.lead || "") + " " + (service.price || "")
    );
  }

  var sectionEl = document.querySelector("[data-service-section]");
  var titleEl = document.querySelector("[data-service-title]");
  var leadEl = document.querySelector("[data-service-lead]");
  var priceEl = document.querySelector("[data-service-price]");
  var backEl = document.querySelector("[data-service-back]");
  var sectionRoot = document.querySelector(".process-faq");
  var accordion = document.querySelector("[data-service-accordion]");

  if (sectionEl) sectionEl.textContent = service.section || "Услуга";
  if (titleEl) titleEl.textContent = service.title;
  if (leadEl) leadEl.textContent = service.lead || "";
  if (priceEl) priceEl.textContent = service.price || "";
  if (backEl && service.sectionId) {
    backEl.setAttribute("href", "services.html#" + service.sectionId);
  }
  if (sectionRoot) {
    sectionRoot.setAttribute("aria-label", service.title);
  }

  if (!accordion) return;

  var blocks = [];
  var num = 1;

  if (service.includes && service.includes.length) {
    var includeHtml = service.includes
      .map(function (item) {
        return '<p class="process-acc__text">' + escapeHtml(item) + "</p>";
      })
      .join("");
    blocks.push({
      title: "Что входит",
      body: includeHtml,
      open: true,
    });
  }

  if (service.process && service.process.length) {
    var processHtml = service.process
      .map(function (step, i) {
        return (
          '<p class="process-acc__text">' +
          escapeHtml(pad(i + 1) + ". " + step) +
          "</p>"
        );
      })
      .join("");
    blocks.push({
      title: "Как работаем",
      body: processHtml,
      open: false,
    });
  }

  if (service.result) {
    blocks.push({
      title: "Что получите",
      body: '<p class="process-acc__text">' + escapeHtml(service.result) + "</p>",
      open: false,
    });
  }

  var html = blocks
    .map(function (block, index) {
      var isOpen = block.open;
      var n = pad(num++);
      return (
        '<div class="process-acc' +
        (isOpen ? " is-open" : "") +
        '" data-appear>' +
        '<button class="process-acc__btn" type="button" aria-expanded="' +
        (isOpen ? "true" : "false") +
        '">' +
        '<span class="process-acc__q">' +
        '<span class="process-acc__num">' +
        n +
        "</span>" +
        escapeHtml(block.title) +
        "</span>" +
        '<span class="process-acc__icon" aria-hidden="true"></span>' +
        "</button>" +
        '<div class="process-acc__panel"' +
        (isOpen ? "" : " hidden") +
        ">" +
        block.body +
        "</div>" +
        "</div>"
      );
    })
    .join("");

  html +=
    '<div class="process-faq__cta">' +
    '<a class="process-faq__cta-btn" href="contact.html">Обсудить проект</a>' +
    "</div>";

  accordion.innerHTML = html;
})();
