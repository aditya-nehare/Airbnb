// FLASH MESSAGE
(() => {
  "use strict";

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add("was-validated");
      },
      false
    );
  });

  const alerts = document.querySelectorAll(".alert");

  alerts.forEach((alert) => {
    setTimeout(() => {
      alert.classList.remove("show");
      alert.classList.add("fade");
      setTimeout(() => {
        alert.remove();
      }, 500);
    }, 3000);
  });
})();

const input = document.getElementById("imageInput");
const preview = document.getElementById("previewImage");

input.addEventListener("input", () => {
  preview.src = input.value;
});

