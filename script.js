// Get the form and handle submissions
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventEvent();

    const userName = document.querySelector("#username").value;
    const email = document.querySelector("#email").value;

    alert(`Thank you, ${userName}! Your email is ${email}.`);
});
