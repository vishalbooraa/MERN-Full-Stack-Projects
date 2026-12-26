// Contact form handler
const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const apiBaseUrl = isLocalDevelopment && window.location.port !== '5000'
  ? 'http://localhost:5000'
  : '';

const contactForm = document.getElementById('contactForm');
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const responseDiv = document.getElementById('responseMessage');

  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  contactForm.setAttribute('aria-busy', 'true');

  try {
    const response = await fetch(`${apiBaseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('The contact server returned an invalid response. Please try again later.');
    }

    if (response.ok) {
      responseDiv.style.color = '#10b981';
      responseDiv.textContent = `✓ ${data.success || "Your enquiry was sent. If you don't receive the confirmation email, please check your inbox and spam folder."}`;
      contactForm.reset();
    } else {
      responseDiv.style.color = '#ef4444';
      responseDiv.textContent = `✗ Error: ${data.error || 'Failed to send message. Please try again.'}`;
    }
  } catch (error) {
    responseDiv.style.color = '#ef4444';
    const errorMessage = error instanceof TypeError
      ? isLocalDevelopment
        ? 'Could not reach the contact server. Start it from the Portfolio folder with "npm start", then try again.'
        : 'Could not reach the contact server. Please try again later.'
      : error.message;
    responseDiv.textContent = `✗ Error: ${errorMessage}`;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send enquiry <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    contactForm.removeAttribute('aria-busy');
    responseDiv.style.display = 'block';
  }
});
