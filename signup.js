
const pwInput = document.getElementById("password");

pwInput.addEventListener("input", function () {
  const val = this.value;
  const wrap = document.getElementById("strength-wrap");
  const fill = document.getElementById("strength-fill");
  const label = document.getElementById("strength-label");

  wrap.style.display = val.length ? "flex" : "none";

  const rules = {
    "rule-len":     val.length >= 8,
    "rule-upper":   /[A-Z]/.test(val),
    "rule-lower":   /[a-z]/.test(val),
    "rule-num":     /\d/.test(val),
    "rule-special": /[@$!%*?&]/.test(val),
  };

  let passed = 0;
  for (const [id, ok] of Object.entries(rules)) {
    const li = document.getElementById(id);
    if (ok) { li.classList.add("passed"); passed++; }
    else     { li.classList.remove("passed"); }
  }


  const pct = (passed / 5) * 100;
  fill.style.width = pct + "%";

  if (passed <= 1) { fill.style.background = "#e53935"; label.textContent = "Weak";   label.style.color = "#e53935"; }
  else if (passed <= 3) { fill.style.background = "#ff9800"; label.textContent = "Fair";   label.style.color = "#ff9800"; }
  else if (passed === 4) { fill.style.background = "#43a047"; label.textContent = "Good";   label.style.color = "#43a047"; }
  else                   { fill.style.background = "#1b5e20"; label.textContent = "Strong"; label.style.color = "#1b5e20"; }
});


document.getElementById("name").addEventListener("blur", function () {
  const err = document.getElementById("err-name");
  if (!this.value.trim()) {
    err.textContent = "Full name is required.";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else {
    err.textContent = "";
    this.classList.remove("invalid"); this.classList.add("valid");
  }
});

document.getElementById("email").addEventListener("blur", function () {
  const err = document.getElementById("err-email");
  const ok  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
  if (!this.value.trim()) {
    err.textContent = "Email is required.";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else if (!ok) {
    err.textContent = "Enter a valid email address.";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else {
    err.textContent = "";
    this.classList.remove("invalid"); this.classList.add("valid");
  }
});

document.getElementById("mobile").addEventListener("blur", function () {
  const err = document.getElementById("err-mobile");
  if (!/^[0-9]{10}$/.test(this.value.trim())) {
    err.textContent = "Must be exactly 10 digits (numbers only).";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else {
    err.textContent = "";
    this.classList.remove("invalid"); this.classList.add("valid");
  }
});

document.getElementById("password").addEventListener("blur", function () {
  const err = document.getElementById("err-password");
  const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!pattern.test(this.value)) {
    err.textContent = "Password doesn't meet all requirements below.";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else {
    err.textContent = "";
    this.classList.remove("invalid"); this.classList.add("valid");
  }
});

document.getElementById("confirm-password").addEventListener("blur", function () {
  const err = document.getElementById("err-confirm");
  if (this.value !== document.getElementById("password").value) {
    err.textContent = "Passwords do not match.";
    this.classList.add("invalid"); this.classList.remove("valid");
  } else if (this.value) {
    err.textContent = "";
    this.classList.remove("invalid"); this.classList.add("valid");
  }
});


function togglePassword() {
  const inp = document.getElementById("password");
  const btn = document.getElementById("pw-toggle");
  if (inp.type === "password") { inp.type = "text";     btn.textContent = "🙈"; }
  else                         { inp.type = "password";  btn.textContent = "👁️"; }
}


function validateForm() {
  const name     = document.getElementById("name").value.trim();
  const email    = document.getElementById("email").value.trim();
  const mobile   = document.getElementById("mobile").value.trim();
  const password = document.getElementById("password").value;
  const confirm  = document.getElementById("confirm-password").value;

  let valid = true;


  const errName = document.getElementById("err-name");
  if (!name) { errName.textContent = "Full name is required."; valid = false; }

 
  const errEmail = document.getElementById("err-email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEmail.textContent = "Enter a valid email address."; valid = false;
  }


  const errMobile = document.getElementById("err-mobile");
  if (!/^[0-9]{10}$/.test(mobile)) {
    errMobile.textContent = "Must be exactly 10 digits (numbers only)."; valid = false;
  }


  const errPw = document.getElementById("err-password");
  const pwPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!pwPattern.test(password)) {
    errPw.textContent = "Password doesn't meet all requirements."; valid = false;
  }


  const errConfirm = document.getElementById("err-confirm");
  if (password !== confirm) {
    errConfirm.textContent = "Passwords do not match."; valid = false;
  }

  if (valid) {

    const users = JSON.parse(localStorage.getItem("bn_users") || "[]");
    const exists = users.find(u => u.email === email);
    if (exists) {
      document.getElementById("err-email").textContent = "This email is already registered.";
      return false;
    }
    users.push({ name, email, mobile, joined: new Date().toLocaleDateString() });
    localStorage.setItem("bn_users", JSON.stringify(users));
  }

  return valid;
}