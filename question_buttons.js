let questionSet = [
  {
    question: "What creature taught the first people to earthbend?",
    answer: "The Badgermole",
  },
  {
    question: "What animal taught the first people to airbend",
    answer: "The Flying Bison",
  },
  {
    question: "What animal taught the first people to firebend",
    answer: "The Dragon",
  },
];

let blindBandit = [
  "No, Katara is a waterbender from the Southern Water Tribe.",
  "No, Zuko is the banished prince of the Fire Nation.",
  "Yes! Toph Beifong is known as the Blind Bandit!",
];

let questionNumber = 0;

const addListener = (item) => {
  item.addEventListener("click", (e) => {
    questionNumber = e.target.attributes.num.value - 1;
    document.querySelector("#answer").textContent = "";
    document.querySelector("#question").textContent =
      questionSet[questionNumber].question;
  });
};

let questionButtons = document.querySelectorAll(".qBtn");

questionButtons.forEach(addListener);

document.querySelector("#check").addEventListener("click", () => {
  document.querySelector("#answer").textContent =
    questionSet[questionNumber].answer;
});

document.querySelectorAll(".which_actor").forEach((button) => {
  button.addEventListener("click", (e) => {
    let choice = e.target.attributes.choice.value;
    document.querySelector("#eowen").textContent =
      blindBandit[choice];
  });
});

document.querySelector("#shire_characters").addEventListener("click", () => {
  let correct_buttons = document.querySelectorAll("[correct]");

  let checked_buttons =
    document.querySelectorAll(
      "input[type=checkbox]:checked"
    );

  if (checked_buttons.length > 4) {
    document.querySelector(
      "#correct_shire_characters"
    ).textContent =
      "You can only pick 4 characters!";

    return;
  }

  let score = 0;

  for (let i = 0; i < correct_buttons.length; i++) {
    for (let j = 0; j < checked_buttons.length; j++) {
      if (correct_buttons[i] === checked_buttons[j]) {
        score++;
      }
    }
  }
  document.querySelector(
    "#correct_shire_characters"
  ).textContent =
    `You scored ${score}/4. Team Avatar includes Aang, Katara, Sokka, and Toph!`;
});

document.querySelector("#which_wizard")
.addEventListener("click", () => {

  let selectedNation =
    document.querySelector(
      "input[type=radio]:checked"
    );

  if (selectedNation.id === "fire") {

    document.querySelector(
      "#correct_wizard"
    ).textContent =
      "Correct! Avatar Roku was born into the Fire Nation.";

  } else {

    let nationName =
      selectedNation.id[0].toUpperCase() +
      selectedNation.id.substring(1);

    document.querySelector(
      "#correct_wizard"
    ).textContent =
      `Not quite! You selected ${nationName}. Avatar Roku was born into the Fire Nation.`;
  }
});