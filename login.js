var container = document.getElementById("container");

// ---------- Saved accounts (stored in the browser, no server yet) ----------

// Same storage name on every page, so they all share the same accounts
var storageName = "loginPageAccounts";

// Get all registered users
function getUsers() {
  var saved = localStorage.getItem(storageName);
  if (saved === null) {
    return [];
  }

  try {
    var users = JSON.parse(saved);
    if (Array.isArray(users)) {
      return users;
    }
  } catch (error) {
    // saved data was broken, so start fresh
  }
  return [];
}

// Find a user by email (returns null if there is no account)
function findUser(email) {
  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === email.toLowerCase()) {
      return users[i];
    }
  }
  return null;
}

// ---------- Show or hide the password ----------

function showHidePassword(inputId, slashId) {
  var pass = document.getElementById(inputId);
  var slash = document.getElementById(slashId);

  if (pass.type === "password") {
    pass.type = "text";
    slash.style.display = "inline";
  } else {
    pass.type = "password";
    slash.style.display = "none";
  }
}

// ---------- Email suggestions ----------

// Show the saved emails that match what is typed
function showSuggestions() {
  var typed = document.getElementById("loginEmail").value.toLowerCase();
  var box = document.getElementById("suggestBox");
  var users = getUsers();

  box.innerHTML = "";

  for (var i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase().indexOf(typed) !== -1) {
      var item = document.createElement("div");
      item.innerText = users[i].email;
      item.onmousedown = pickEmail;
      box.appendChild(item);
    }
  }

  if (box.children.length === 0) {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Put the clicked email in the input
function pickEmail(event) {
  document.getElementById("loginEmail").value = event.target.innerText;
  document.getElementById("suggestBox").style.display = "none";
  document.getElementById("loginPassword").focus();
  event.preventDefault();
}

// Hide the suggestion list
function hideSuggestions() {
  document.getElementById("suggestBox").style.display = "none";
}

// ---------- Sign In ----------

function checkLogin(event) {
  event.preventDefault();

  var email = document.getElementById("loginEmail").value;
  var password = document.getElementById("loginPassword").value;
  var emailMsg = document.getElementById("loginEmailMsg");
  var passMsg = document.getElementById("loginPassMsg");

  emailMsg.innerText = "";
  passMsg.innerText = "";

  if (email === "" || email.indexOf("@") === -1) {
    emailMsg.innerText = "Please enter a valid email";
    return false;
  }

  // First check if this email has an account
  var user = findUser(email);

  if (user === null) {
    emailMsg.innerText = "Email ID does not exist. Please sign up first";
    return false;
  }

  // Then check the password
  if (password === "") {
    passMsg.innerText = "Please enter your password";
    return false;
  }

  if (user.password !== password) {
    passMsg.innerText = "Wrong password";
    return false;
  }

  // Show the welcome box
  document.getElementById("welcomeTitle").innerText = "Welcome, " + user.name + "!";
  container.style.display = "none";
  document.getElementById("welcomeBox").style.display = "block";
  return true;
}

// ---------- Back to the login screen ----------

function goBack() {
  document.getElementById("loginForm").reset();
  document.getElementById("loginPassword").type = "password";
  document.getElementById("slash3").style.display = "none";
  document.getElementById("welcomeBox").style.display = "none";
  container.style.display = "block";
}

// ---------- Red card flows to the Sign Up page ----------

function goToSignUp() {
  container.classList.add("active");
  container.classList.add("leaving");

  // open the Sign Up page when the animation is finished
  setTimeout(function () {
    window.location.href = "SignUp.html";
  }, 900);
}

// If the browser Back button brings this page back, reset the card
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    container.classList.remove("active");
    container.classList.remove("leaving");
  }
});
