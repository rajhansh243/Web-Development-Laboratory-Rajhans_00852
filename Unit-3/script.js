// This button changes the page theme.
let themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
  document.body.classList.toggle("dark");
});