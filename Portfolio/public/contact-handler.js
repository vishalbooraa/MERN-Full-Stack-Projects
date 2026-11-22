// Contact form handler
const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const apiBaseUrl = isLocalDevelopment && window.location.port !== '5000'
  ? 'http://localhost:5000'
  : '';

document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  const responseDiv = document.getElementById('responseMessage');

  try {
    const response = await fetch(`${apiBaseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if (response.ok) {
      responseDiv.style.color = '#10b981';
      responseDiv.innerHTML = '<strong>✓ Message sent successfully!</strong>';
      document.getElementById('contactForm').reset();
    } else {
      responseDiv.style.color = '#ef4444';
      responseDiv.innerHTML = '<strong>✗ Error:</strong> ' + (data.error || 'Failed to send message');
    }
  } catch (error) {
    responseDiv.style.color = '#ef4444';
    const message = isLocalDevelopment
      ? 'Could not reach the contact server. Start it from the Portfolio folder with "npm start", then try again.'
      : 'Could not reach the contact server. Please try again later.';
    responseDiv.textContent = `✗ Error: ${message}`;
  }

  responseDiv.style.display = 'block';
});
