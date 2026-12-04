// The email we are resetting the password for
var resetEmail = "";

// ---------- Saved accounts (same storage as the Login page) ----------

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

// ---------- Email suggestions ----------

// Show the saved emails that match what is typed
function showSuggestions() {
  var typed = document.getElementById("email").value.toLowerCase();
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
  document.getElementById("email").value = event.target.innerText;
  document.getElementById("suggestBox").style.display = "none";
  event.preventDefault();
}

// Hide the suggestion list
function hideSuggestions() {
  document.getElementById("suggestBox").style.display = "none";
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

// ---------- Step 1: check the email ----------

function checkEmail(event) {
  event.preventDefault();

  var email = document.getElementById("email").value;
  var emailMsg = document.getElementById("emailMsg");

  emailMsg.innerText = "";

  if (email === "" || email.indexOf("@") === -1) {
    emailMsg.innerText = "Please enter a valid email";
    return false;
  }

  if (findUser(email) === null) {
    emailMsg.innerText = "Email ID does not exist. Please sign up first";
    return false;
  }

  // Email is registered, show the reset form
  resetEmail = email;
  document.getElementById("resetInfo").innerText = "Set a new password for " + email;
  document.getElementById("emailForm").style.display = "none";
  document.getElementById("resetForm").style.display = "flex";
  return true;
}

// ---------- Step 2: save the new password ----------

function resetPassword(event) {
  event.preventDefault();

  var newPassword = document.getElementById("newPassword").value;
  var confirmPassword = document.getElementById("confirmPassword").value;
  var newPassMsg = document.getElementById("newPassMsg");
  var confirmMsg = document.getElementById("confirmMsg");

  newPassMsg.innerText = "";
  confirmMsg.innerText = "";

  if (newPassword.length < 6) {
    newPassMsg.innerText = "Password must be at least 6 characters";
    return false;
  }

  var user = findUser(resetEmail);

  if (user.password === newPassword) {
    newPassMsg.innerText = "New password must be different from the old one";
    return false;
  }

  if (confirmPassword !== newPassword) {
    confirmMsg.innerText = "Passwords do not match";
    return false;
  }

  // Save the new password
  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === resetEmail.toLowerCase()) {
      users[i].password = newPassword;
    }
  }
  saveUsers(users);

  // Show success screen
  document.getElementById("container").style.display = "none";
  document.getElementById("welcomeBox").style.display = "block";
  return true;
}

// Function to go to the login page
function goToLogin() {
  window.location.href = "index.html";
}
