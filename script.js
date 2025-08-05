

function login() {
  const correctUsername = "admin";
  const correctPassword = "1234";

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === correctUsername && password === correctPassword) {
    message.style.color = "green";
    message.textContent = "✅ Login successful! Welcome, " + username;
  } else if (username !== correctUsername) {
    message.style.color = "red";
    message.textContent = "❌ Incorrect username.";
  } else if (password !== correctPassword) {
    message.style.color = "red";
    message.textContent = "❌ Incorrect password.";
  }
}


