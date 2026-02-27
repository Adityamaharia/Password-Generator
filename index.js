const length = document.getElementById("length");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const passwordDisplay = document.getElementById("password");

function generatePassword() {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+-=";

  let charSet = "";
  let password = "";

  if (lowercase.checked) charSet += lowercaseChars;
  if (uppercase.checked) charSet += uppercaseChars;
  if (numbers.checked) charSet += numberChars;
  if (symbols.checked) charSet += symbolChars;

  passwordDisplay.style.display = "block";
  if (length.value <= 0) {
    passwordDisplay.innerText = "Please enter a valid length.";
    return;
  }
  if (charSet.length === 0) {
    passwordDisplay.innerText = "Please select at least one character type.";
    return;
  }
  for (let i = 0; i < length.value; i++) {
    const randomIndex = Math.floor(Math.random() * charSet.length);
    password += charSet[randomIndex];
  }
  passwordDisplay.textContent = `${password}`;
}
