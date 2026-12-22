// Show a reminder when the button is clicked.
let scheduleButton = document.getElementById("scheduleButton");
let reminder = document.getElementById("reminder");

scheduleButton.addEventListener("click", function() {
  reminder.innerHTML = "College Tech Day is on 20 February 2027.";
});