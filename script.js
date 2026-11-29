// === START: 3. SHREYASI (Floor Manager) ===


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".year").forEach((year) => { year.textContent = new Date().getFullYear(); });

  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }


  // === END: 3. SHREYASI ===


  // === START: 4. SABIYA (Customer Service) ===

  const form = document.querySelector("#order-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const fields = ["name", "phone", "email", "order-item"];
  const showError = (field) => {
    const input = document.getElementById(field);
    const error = document.getElementById(`${field}-error`);
    if (input.validity.valid) { error.textContent = ""; input.removeAttribute("aria-invalid"); return true; }
    input.setAttribute("aria-invalid", "true");
    error.textContent = input.validity.valueMissing ? "Please complete this field." : "Please enter a valid value.";
    return false;
  };
  fields.forEach((field) => document.getElementById(field).addEventListener("blur", () => showError(field)));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(showError).every(Boolean);
    if (!valid) { status.textContent = "Please review the highlighted fields."; document.querySelector("[aria-invalid='true']").focus(); return; }
    status.textContent = `Thanks, ${document.getElementById("name").value}. Your request is ready for the cafe team.`;
    form.reset();
  });
});


// === END: 4. SABIYA ===