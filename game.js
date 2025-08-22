var live = document.getElementById("liveNo");
var msg = document.getElementById("message");
var submit = document.getElementById("submit");

var randomNumber = Math.floor(Math.random() * 100) + 1; // Random num
console.log("Secret number:", randomNumber); // Debug ku paakanum na console la varum

var lives = 5;
live.innerHTML = lives; // Show starting lives

submit.onclick = () => {
  var userInput = parseInt(document.getElementById("num").value);
  let message = "";

  // Validation
  if (!userInput || userInput < 1 || userInput > 100) {
    msg.style.display = "block";
    msg.style.color = "red";
    msg.innerHTML = "Please enter a valid number between 1 and 100.";
    return;
  }

  lives--;

  if (userInput === randomNumber) {
    // Win -> Store number and go to win.html
    localStorage.setItem("winningNumber", randomNumber);
    location.href = "win.html";
  } else if (lives === 0) {
    // Loss -> Store number and go to lose.html
    localStorage.setItem("winningNumber", randomNumber);
    location.href = "lose.html";
  } else if (userInput > randomNumber) {
    message = "Your guess is too high. Try again!";
  } else if (userInput < randomNumber) {
    message = "Your guess is too low. Try again!";
  }

  msg.style.display = "block";
  msg.style.color = "black";
  msg.innerHTML = message;
  live.innerHTML = lives;
};
