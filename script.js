document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Simple validation
  if (!name || !email || !message) {
    document.getElementById('formMessage').textContent = 'Please fill in all fields.';
    document.getElementById('formMessage').style.color = 'red';
    return;
  }

  // Success message (you can integrate backend/email API here)
  document.getElementById('formMessage').textContent = 'Thank you! Your message has been sent.';
  document.getElementById('formMessage').style.color = 'green';

  // Reset form
  document.getElementById('contactForm').reset();
});
