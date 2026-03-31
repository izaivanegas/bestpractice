document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const fields = ['name', 'email', 'subject', 'message'];
  let valid = true;

  fields.forEach((field) => {
    const input = document.getElementById(field);
    const error = document.getElementById(field + 'Error');
    input.classList.remove('input-error');
    error.textContent = '';

    if (!input.value.trim()) {
      error.textContent = 'Este campo es obligatorio.';
      input.classList.add('input-error');
      valid = false;
    } else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      error.textContent = 'Ingresa un correo válido.';
      input.classList.add('input-error');
      valid = false;
    }
  });

  if (valid) {
    document.getElementById('formSuccess').textContent = '¡Mensaje enviado! Te responderé pronto.';
    this.reset();
  }
});
