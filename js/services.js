// services.js — Validación del formulario de consultoría

const form = document.getElementById('consultingForm');
const successMsg = document.getElementById('consultingSuccess');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('cName');
  const nameError = document.getElementById('cNameError');
  if (name.value.trim().length < 2) {
    nameError.textContent = 'Por favor ingresa tu nombre.';
    valid = false;
  } else {
    nameError.textContent = '';
  }

  const email = document.getElementById('cEmail');
  const emailError = document.getElementById('cEmailError');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    emailError.textContent = 'Ingresa un correo electrónico válido.';
    valid = false;
  } else {
    emailError.textContent = '';
  }

  const service = document.getElementById('cService');
  const serviceError = document.getElementById('cServiceError');
  if (!service.value) {
    serviceError.textContent = 'Selecciona un servicio de interés.';
    valid = false;
  } else {
    serviceError.textContent = '';
  }

  const description = document.getElementById('cDescription');
  const descriptionError = document.getElementById('cDescriptionError');
  if (description.value.trim().length < 20) {
    descriptionError.textContent = 'Por favor describe tu necesidad (mínimo 20 caracteres).';
    valid = false;
  } else {
    descriptionError.textContent = '';
  }

  if (valid) {
    form.style.display = 'none';
    successMsg.style.display = 'block';
  }
});
