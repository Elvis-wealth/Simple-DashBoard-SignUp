const form = document.getElementById("form");
const signUpButton = document.getElementById("signUp");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalButton = document.getElementById("close-modal");
const modalSignUp = document.getElementById("modal-signUp");
const fullName = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const nameError = document.getElementById("nameerror");
const emailError = document.getElementById("emailerror");
const passwordError = document.getElementById("passworderror");
const welcomeMessage = document.getElementById("welcome-message");
const createButton = document.getElementById("btn-atn");
const fileOverlay = document.getElementById("file-modal-overlay");
const fileModal = document.getElementById("file-modal-signUp");
const closeFileModalButton = document.getElementById("close-file-modal");
const fileForm = document.getElementById("file-form");
const fileName = document.getElementById("filename");
const fileDescription = document.getElementById("fileDescription");
const fileNameError = document.getElementById("filenameerror");
const fileDescriptionError = document.getElementById("fileDescriptionerror");
const fileLink = document.getElementById("fileLink");
const fileLinkError = document.getElementById("fileLinkerror");
const fileContainer = document.getElementById("files-container");

signUpButton.addEventListener("click", openSignUpModal);

function openSignUpModal() {
  modalOverlay.classList.remove("modal-overlay");
  modalOverlay.classList.add("modal-overlay-visible");
}
closeModalButton.addEventListener("click", closeModal);

function closeModal() {
  modalOverlay.classList.remove("modal-overlay-visible");
  modalOverlay.classList.add("modal-overlay");
}
function createNewFile() {
  fileOverlay.classList.remove("file-modal-overlay");
  fileOverlay.classList.add("file-modal-overlay-visible");
}
function closeFileModal() {
  if (fileOverlay.classList.contains("file-modal-overlay-visible")) {
    fileOverlay.classList.remove("file-modal-overlay-visible");
    fileOverlay.classList.add("file-modal-overlay");
  }
}
createButton.addEventListener("click", createNewFile);
closeFileModalButton.addEventListener("click", closeFileModal);
// has 2 words with only letters and space
function fullNameIsValid(name) {
  let nameValue = name.trim().split(" ");
  if (nameValue.length < 2) {
    return false;
  }
  return true;
}
// First and last name should be at least 3 characters long
function hasTwoValidNames(text) {
  let textValue = text.trim().split(" ");
  let firstName = textValue[0];
  let lastName = textValue[1];
  return {
    firstName: firstName,
    lastName: lastName,
  };
}

function hasThreeChars(name) {
  let nameValue = name.trim();
  return nameValue.length >= 3;
}

function ValidFullName(fullname) {
  if (!fullNameIsValid(fullname)) {
    nameError.textContent =
      "Please enter your full name (first and last name).";
    return false;
  }
  const names = hasTwoValidNames(fullname);
  if (!hasThreeChars(names.firstName) || !hasThreeChars(names.lastName)) {
    nameError.textContent =
      "First and last name should be at least 3 characters long.";
    return false;
  }

  nameError.textContent = "";
  return true;
}

fullName.addEventListener("input", function () {
  ValidFullName(fullName.value);
});
// Email
function checkEmail(text) {
  let emailValue = text.trim();
  if (emailValue.indexOf("@") === -1) {
    return false;
  }
  return true;
}
function blockedList(text) {
  let textValue = text.trim();
  const blockedList = ["tempmail.com", "example.com", "hoa.com"];
  let isBlocked = false;

  blockedList.forEach((domain) => {
    if (textValue.includes(domain)) {
      isBlocked = true;
    }
  });
  return isBlocked;
}
console.log(blockedList("elvis@tempmail.com"));

function ValidEmail(email) {
  if (!checkEmail(email)) {
    emailError.textContent = "Please enter a valid email address.";
    return false;
  }
  if (blockedList(email)) {
    emailError.textContent =
      "The email domain you have entered is not allowed.";
    return false;
  }
  emailError.textContent = "";
  return true;
}
email.addEventListener("input", function () {
  ValidEmail(email.value);
});
// Password
function hasEightChars(text) {
  let textValue = text.trim();
  return textValue.length >= 8;
}
function hasUpperCaseLetter(text) {
  let textValue = text.trim();
  if (textValue.toLowerCase() !== textValue) {
    return true;
  }
  return false;
}

function hasNumber(text) {
  let textValue = text.trim();
  let i = 0;
  while (i < textValue.length) {
    let ch = textValue[i];
    if (ch >= "0" && ch <= "9") {
      return true;
    }
    i++;
  }
  return false;
}

function ValidPassword(password) {
  if (!hasEightChars(password)) {
    passwordError.textContent = "Password must be at least 8 characters long.";
    return false;
  }
  if (!hasUpperCaseLetter(password)) {
    passwordError.textContent =
      "Password must contain at least one uppercase letter.";
    return false;
  }
  if (!hasNumber(password)) {
    passwordError.textContent = "Password must contain at least one number.";
    return false;
  }
  passwordError.textContent = "";
  return true;
}

password.addEventListener("input", function () {
  ValidPassword(password.value);
});

const userData = [];
// form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const isFullNameValid = ValidFullName(fullName.value);
  const isEmailValid = ValidEmail(email.value);
  const isPasswordValid = ValidPassword(password.value);

  if (isFullNameValid && isEmailValid && isPasswordValid) {
    const newUser = {
      Fullname: fullName.value.trim(),
      Email: email.value.trim(),
      Password: password.value.trim(),
    };
    userData.push(newUser);
    localStorage.setItem("userData", JSON.stringify(userData));
    form.reset();
    closeModal();
    alert("Sign up successful!");
  }
});
// File creation form

let createdFiles = [];

function IsFileNameEmpty(name) {
  let nameValue = name.value;
  if (nameValue.trim() === "") {
    fileNameError.textContent = "File name cannot be empty.";
    return true;
  }
  return false;
}
function IsFileDescriptionEmpty(description) {
  let descriptionValue = description.value;
  if (descriptionValue.trim() === "") {
    fileDescriptionError.textContent = "File description cannot be empty.";
    return true;
  }
  return false;
}

fileName.addEventListener("input", function () {
  IsFileNameEmpty(fileName);
});
fileDescription.addEventListener("input", function () {
  IsFileDescriptionEmpty(fileDescription);
});

fileForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const fileNameValue = fileName.value;
  const fileDescriptionValue = fileDescription.value;
  const fileLinkValue = fileLink.value;

  if (fileNameValue === "") {
    fileNameError.textContent = "File name cannot be empty.";
    return;
  }
  if (fileDescriptionValue === "") {
    fileDescriptionError.textContent = "File description cannot be empty.";
    return;
  }
  if (fileLinkValue === "") {
    fileLinkError.textContent = "File link cannot be empty.";
    return;
  }

  let newFile = {
    fileName: fileNameValue,
    fileLink: fileLinkValue,
    fileDescription: fileDescriptionValue,
  };
  createdFiles.push(newFile);
  localStorage.setItem("createdFiles", JSON.stringify(createdFiles));
  fileForm.reset();
  closeFileModal();
  loadCreatedFiles();
  printToUi();
});
// fetch created files from local storage on page load
function loadCreatedFiles() {
  if (localStorage.getItem("createdFiles")) {
    createdFiles = JSON.parse(localStorage.getItem("createdFiles"));
  }
}
function printToUi() {
  fileContainer.innerHTML = "";
  createdFiles.forEach((file) => {
    const fileDiv = document.createElement("div");
    fileDiv.classList.add("files");
    const titleIconDiv = document.createElement("div");
    titleIconDiv.classList.add("title-icon");
    const titleLink = document.createElement("a");
    titleLink.setAttribute("href", file.fileLink);
    titleLink.setAttribute("target", "_blank");
    titleLink.textContent = file.fileName;
    const trashIcon = document.createElement("i");
    trashIcon.setAttribute("data-lucide", "trash-2");
    trashIcon.classList.add("icon");

    const fileDescriptionDiv = document.createElement("div");
    fileDescriptionDiv.classList.add("file-description");
    const descriptionP = document.createElement("p");
    descriptionP.textContent = file.fileDescription;

    // Append elements
    fileDescriptionDiv.append(descriptionP);
    titleIconDiv.append(titleLink, trashIcon);
    fileDiv.append(titleIconDiv, fileDescriptionDiv);
    fileContainer.append(fileDiv);
  });
  lucide.createIcons();
}
