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

// Save all users
function saveUsers(users) {
  localStorage.setItem(storageName, JSON.stringify(users));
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

// ---------- Show or hide a password ----------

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

// ---------- Sign Up ----------

function checkSignup(event) {
  event.preventDefault();

  var name = document.getElementById("signName").value;
  var email = document.getElementById("signEmail").value;
  var password = document.getElementById("signPassword").value;
  var confirmPassword = document.getElementById("signConfirm").value;
  var terms = document.getElementById("signTerms").checked;

  var nameMsg = document.getElementById("signNameMsg");
  var emailMsg = document.getElementById("signEmailMsg");
  var passMsg = document.getElementById("signPassMsg");
  var confirmMsg = document.getElementById("signConfirmMsg");
  var termsMsg = document.getElementById("signTermsMsg");

  nameMsg.innerText = "";
  emailMsg.innerText = "";
  passMsg.innerText = "";
  confirmMsg.innerText = "";
  termsMsg.innerText = "";

  if (name === "") {
    nameMsg.innerText = "Please enter your name";
    return false;
  }

  if (email === "" || email.indexOf("@") === -1) {
    emailMsg.innerText = "Please enter a valid email";
    return false;
  }

  if (findUser(email) !== null) {
    emailMsg.innerText = "This email is already registered";
    return false;
  }

  if (password.length < 6) {
    passMsg.innerText = "Password must be at least 6 characters";
    return false;
  }

  if (confirmPassword !== password) {
    confirmMsg.innerText = "Passwords do not match";
    return false;
  }

  if (terms === false) {
    termsMsg.innerText = "Please accept the terms";
    return false;
  }

  // Save the new account
  var users = getUsers();
  users.push({ name: name, email: email, password: password });
  saveUsers(users);

  // Show the success box
  container.style.display = "none";
  document.getElementById("welcomeBox").style.display = "block";
  return true;
}

// Function to go to the login page
function goToLogin() {
  window.location.href = "index.html";
}

// ---------- Red card flows back to the Sign In page ----------

function goToSignIn() {
  container.classList.remove("active");
  container.classList.remove("static");
  container.classList.add("leaving");

  // open the Sign In page when the animation is finished
  setTimeout(function () {
    window.location.href = "index.html";
  }, 900);
}

// If the browser Back button brings this page back, reset the card
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    container.classList.add("active");
    container.classList.add("static");
    container.classList.remove("leaving");
  }
});
