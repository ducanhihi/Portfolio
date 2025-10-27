
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

const btnSubmit = document.getElementById("btnSubmit");
const nameElement = document.getElementById("name");
const emailElement = document.getElementById("email");
const messageElement = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

/* Contact*/
btnSubmit.addEventListener("click", (e) => {
    e.preventDefault();

    const name = nameElement.value.trim();
    const email = emailElement.value.trim();
    const message = messageElement.value.trim();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";
    successMessage.classList.remove("show");

    let isValid = true;

    if (name === "") {
        nameError.textContent = "Name cannot be null";
        isValid = false;
    }

    if (email === "") {
        emailError.textContent = "Email cannot be null";
        isValid = false;
    } else if (!email.includes("@") || !email.endsWith(".com")) {
        emailError.textContent = "Invalid email (must have @ and .com).";
        isValid = false;
    }

    if (message === "") {
        messageError.textContent = "Message cannot be null.";
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent = "Message must be at least 10 characters";
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Thank you!!!";
        successMessage.classList.add("show");
        localStorage.setItem("name", nameElement.value)
        localStorage.setItem("email", emailElement.value)
        localStorage.setItem("message", messageElement.value)
    }
});

function myFunction(event) {
    event.preventDefault();
    document.body.classList.toggle('light-mode');
}
