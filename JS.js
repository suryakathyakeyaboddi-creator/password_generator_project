const empty = "",
  uCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lCase = "abcdefghijklmnopqrstuvwxyz",
  number = "0123456789",
  symbol = "!@#$%^&*=-_";

let pLength = document.getElementById("length");
let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let pNumber = document.getElementById("numbers");
let pSymbol = document.getElementById("symbols");
let generateBtn = document.getElementById("generate");
let password = document.getElementById("password");
let copyBtn = document.getElementById("copy");

generateBtn.addEventListener("click", () => {
  let initialPassword = empty;

  if (uppercase.checked) initialPassword += uCase;
  if (lowercase.checked) initialPassword += lCase;
  if (pNumber.checked) initialPassword += number;
  if (pSymbol.checked) initialPassword += symbol;

  if (initialPassword === "") {
    alert("Please select at least one checkbox!");
    return;
  }

  password.value = generatePassword(parseInt(pLength.value), initialPassword);
});

function generatePassword(length, initialPassword) {
  let pass = "";
  for (let i = 0; i < length; i++) {
    pass += initialPassword.charAt(
      Math.floor(Math.random() * initialPassword.length)
    );
  }
  return pass;
}

copyBtn.addEventListener("click", () => {
  if (password.value === "") {
    alert("Please generate a password first!");
  } else {
    navigator.clipboard.writeText(password.value)
      .then(() => {
        alert("Password copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        alert("Failed to copy password.");
      });
  }
});

  
  

