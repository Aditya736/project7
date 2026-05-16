let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const playGame = (userChoice) => {
  console.log("user choice =", userChoice);
  const compChoice = genCompChoice();
  console.log("comp choice =", compChoice);

  // if–else logic starts here
  if (userChoice === compChoice) {
    console.log("Game Draw");
  } else if (
    (userChoice === "rock" && compChoice === "scissor") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissor" && compChoice === "paper")
  ) {
    userscore++;
    console.log("You Win");
    console.log("User Score =", userscore);
  } else {
    compscore++;
    console.log("Computer Wins");
    console.log("Computer Score =", compscore);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    console.log("choice was clicked:", userChoice);
    playGame(userChoice);
  });
});
