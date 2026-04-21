// REGISTER
async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const res = await fetch("/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  alert(data.message);

  window.location.href = "login.html";
}

// LOGIN
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch("/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  alert(data.message);

  localStorage.setItem("userEmail", email);
  window.location.href = "booking.html";
}

// BOOK SEAT
async function bookSeat() {
  const seatNumber = document.getElementById("seatNumber").value;
  const email = localStorage.getItem("userEmail");

  const res = await fetch("/api/booking/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userEmail: email,
      seatNumber: Number(seatNumber)
    })
  });

  const data = await res.json();
  alert(data.message);
}