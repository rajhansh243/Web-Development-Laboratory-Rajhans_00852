const scheduleButton = document.querySelector("#scheduleButton");
const reminder = document.querySelector("#reminder");

scheduleButton.addEventListener("click", () => {
  reminder.textContent = "Reminder: College Tech Day is scheduled for 20 February 2027.";
});