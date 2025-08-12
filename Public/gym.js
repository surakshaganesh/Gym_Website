// ======= Navbar Toggle =======
const hamburger = document.getElementById('hamburger');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// ======= Auth Modal & Forms =======
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("authModal");
  const registerBtn = document.querySelector(".btn"); // REGISTER button on hero
  const closeModal = document.getElementById("closeModal");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const showLoginBtn = document.getElementById("showLogin");
  const showRegisterBtn = document.getElementById("showRegister");

  const authMessage = document.getElementById("authMessage");

  // Show/hide modal
  registerBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    showLogin();
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Switch between forms
  showLoginBtn.addEventListener("click", showLogin);
  showRegisterBtn.addEventListener("click", showRegister);

  function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    showLoginBtn.classList.add("active");
    showRegisterBtn.classList.remove("active");
  }

  function showRegister() {
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    showLoginBtn.classList.remove("active");
    showRegisterBtn.classList.add("active");
  }

  // ===== REGISTER FORM SUBMIT =====
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const regData = {
      name: registerForm.name.value,
      email: registerForm.email.value,
      password: registerForm.password.value
    };
    await handleAuth("/api/auth/register", regData);
  });

  // ===== LOGIN FORM SUBMIT =====
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const loginData = {
      email: loginForm.email.value,
      password: loginForm.password.value
    };
    await handleAuth("/api/auth/login", loginData);
  });

  // Shared function for login/register
  async function handleAuth(url, dataObj) {
    try {
      const res = await fetch(`http://localhost:3000${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataObj)
      });
      const data = await res.json();
      authMessage.textContent = data.message || data.error;
      authMessage.style.color = res.ok ? "green" : "red";
    } catch {
      authMessage.textContent = "Request failed. Try again!";
      authMessage.style.color = "red";
    }
  }
});

// ======= Booking Form =======
const bookingModal = document.getElementById('bookingModal');
const openBtn = document.getElementById('openBookingBtn');
const closeBtn = document.getElementById('closeBookingBtn');
const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');

openBtn.addEventListener('click', () => bookingModal.style.display = 'block');
closeBtn.addEventListener('click', closeBooking);
window.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBooking();
});

function closeBooking() {
  bookingModal.style.display = 'none';
  bookingForm.reset();
  bookingMessage.textContent = '';
}

bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const bookingData = Object.fromEntries(new FormData(bookingForm).entries());

  try {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    const data = await res.json();
    bookingMessage.textContent = data.message || data.error;
    bookingForm.reset();
  } catch {
    bookingMessage.textContent = 'Booking failed. Try again!';
  }
});

// ======= Contact Form Validation =======
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  alert('Message sent successfully!');
  contactForm.reset();
});

// ======= Load Trainers =======
fetch('/api/trainers')
  .then(res => res.json())
  .then(data => {
    const trainerSection = document.querySelector('#trainer-list');
    trainerSection.innerHTML = data.map(trainer => `
      <div class="trainer-card">
        <img src="${trainer.image_url}" alt="${trainer.name}">
        <h3>${trainer.name}</h3>
        <p>${trainer.specialty}</p>
      </div>
    `).join('');
  });
