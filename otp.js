// This variable stores the OTP we generate (demo only, no real SMS)
var generatedOtp = "";

// Function to make a random 6 digit OTP
function makeOtp() {
  generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  alert("Demo OTP: " + generatedOtp);
}

// Function to check the mobile number and send OTP
function sendOtp(event) {
  event.preventDefault();

  var phone = document.getElementById("phone").value;
  var phoneMsg = document.getElementById("phoneMsg");

  phoneMsg.innerText = "";

  if (phone.length !== 10 || isNaN(phone)) {
    phoneMsg.innerText = "Please enter a valid 10 digit number";
    return false;
  }

  makeOtp();

  // Show the OTP screen
  document.getElementById("otpInfo").innerText = "Enter the 6-digit code sent to " + phone;
  document.getElementById("phoneForm").style.display = "none";
  document.getElementById("otpForm").style.display = "flex";
  document.getElementsByClassName("otp-digit")[0].focus();
  return false;
}

// Function to jump to the next box when a digit is typed
function moveNext(box) {
  var boxes = document.getElementsByClassName("otp-digit");

  // allow only numbers
  if (isNaN(box.value)) {
    box.value = "";
    return;
  }

  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i] === box && box.value !== "" && i < boxes.length - 1) {
      boxes[i + 1].focus();
    }
  }
}

// Function to go back to the previous box on Backspace
function moveBack(event, box) {
  var boxes = document.getElementsByClassName("otp-digit");

  if (event.key === "Backspace" && box.value === "") {
    for (var i = 0; i < boxes.length; i++) {
      if (boxes[i] === box && i > 0) {
        boxes[i - 1].focus();
      }
    }
  }
}

// Function to check the OTP
function verifyOtp(event) {
  event.preventDefault();

  var boxes = document.getElementsByClassName("otp-digit");
  var otpMsg = document.getElementById("otpMsg");
  var enteredOtp = "";

  otpMsg.innerText = "";

  for (var i = 0; i < boxes.length; i++) {
    enteredOtp = enteredOtp + boxes[i].value;
  }

  if (enteredOtp.length < 6) {
    otpMsg.innerText = "Please enter the 6 digit code";
    return false;
  }

  if (enteredOtp !== generatedOtp) {
    otpMsg.innerText = "Wrong OTP, please try again";
    return false;
  }

  // Show success screen
  document.getElementById("container").style.display = "none";
  document.getElementById("welcomeBox").style.display = "block";
  return true;
}

// Function to clear the OTP boxes
function clearBoxes() {
  var boxes = document.getElementsByClassName("otp-digit");

  for (var i = 0; i < boxes.length; i++) {
    boxes[i].value = "";
  }
  document.getElementById("otpMsg").innerText = "";
  boxes[0].focus();
}

// Function to send a new OTP
function resendOtp() {
  clearBoxes();
  makeOtp();
}

// Function to go back and change the mobile number
function changeNumber() {
  clearBoxes();
  document.getElementById("otpForm").style.display = "none";
  document.getElementById("phoneForm").style.display = "flex";
}

// Function to go to the login page
function goToLogin() {
  window.location.href = "index.html";
}
