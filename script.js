function checkAnswer() {
  var answer = document.getElementById("answer").value;
  var message = document.getElementById("message");

  if (answer === "22 oktober 2025") {
    window.location.href = "memories.html";
  } else {
    message.innerHTML = "Try again sayang wle";
  }
}