document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("join-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "You are on the CLUBVIP waitlist.";
  form.reset();
});
