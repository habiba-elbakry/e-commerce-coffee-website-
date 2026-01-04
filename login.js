const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = form.email.value.trim();
  const password = form.password.value.trim();

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const matchedUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (matchedUser) {
    alert(`Welcome back, ${matchedUser.name}!`);
    localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
    window.location.href = "index.html"; 
  } else {
    alert("Invalid email or password. Please try again or sign up first.");
  }
});
