document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registrationForm");
  const successMessage = document.getElementById("successMessage");

  const fields = [
    { id: "nama", errorId: "namaError", label: "Nama lengkap" },
    { id: "nim", errorId: "nimError", label: "NIM" },
    { id: "email", errorId: "emailError", label: "Email" },
    { id: "prodi", errorId: "prodiError", label: "Program studi" },
    { id: "alasan", errorId: "alasanError", label: "Alasan bergabung" }
  ];

  function showError(field, message) {
    document.getElementById(field.errorId).textContent = message;
    document.getElementById(field.id).classList.add("input-invalid");
  }

  function clearError(field) {
    document.getElementById(field.errorId).textContent = "";
    document.getElementById(field.id).classList.remove("input-invalid");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      const value = input.value.trim();
      clearError(field);

      if (value === "") {
        showError(field, field.label + " wajib diisi.");
        isValid = false;
      } else if (field.id === "email") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
          showError(field, "Masukkan alamat email dengan format yang benar.");
          isValid = false;
        }
      }
    });

    if (!isValid) {
      successMessage.hidden = true;
      const firstInvalid = form.querySelector(".input-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nama = document.getElementById("nama").value.trim();
    successMessage.textContent = "Pendaftaran berhasil dikirim, " + nama +
      "! (Demo: data belum disimpan ke server.)";
    successMessage.hidden = false;
    form.reset();
    fields.forEach(clearError);
  });

  fields.forEach(function (field) {
    document.getElementById(field.id).addEventListener("input", function () {
      clearError(field);
      successMessage.hidden = true;
    });
  });
});
