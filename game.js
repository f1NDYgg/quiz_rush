// state object
const game = {
  players: [
    { number: 1, score: 0 },
    { number: 2, score: 0 },
  ],
  subjectId: GAME_DATA.settings.defaultSubject,
  questionsPerPlayer: GAME_DATA.settings.defaultQuestionsPerPlayer,
  questionQueue: [],
  turnIndex: 0,
  selectedIndex: null,
  history: [],
};

// Change screens
function showScreen(id) {
  const screens = document.querySelectorAll(".screen");
  for (let i = 0; i < screens.length; i++) {
    screens[i].hidden = screens[i].id !== id;
  }
}
document.querySelectorAll("[data-goto]").forEach(function (button) {
  button.addEventListener("click", function (event) {
    event.preventDefault();
    const target = button.dataset.goto;
    if (target === "players") showPlayers();
    else if (target === "subject") showSubject();
    else showScreen(target);
  });
});
showScreen("home");

const playerList = document.querySelector("#player-list");
const SMILEY =
  '<svg class="shape shape--md" aria-hidden="true"><use href="#s-smiley"/></svg>';

// PLAYERS
function showPlayers() {
  playerList.replaceChildren();
  for (let i = 0; i < game.players.length; i++) {
    const player = game.players[i];
    const card = document.createElement("li");
    card.className = "player-card player-" + (i + 1);

    let removeButton = "";
    if (i > 0 && i === game.players.length - 1) {
      removeButton =
        '<button class="icon-button" type="button" aria-label="Remove player">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button>';
    }
    card.innerHTML =
      '<div class="player-card__top"><span class="player-card__label">' +
      SMILEY +
      "Player " +
      player.number +
      "</span>" +
      removeButton +
      "</div>";
    if (removeButton !== "") {
      card.querySelector("button").addEventListener("click", removePlayer);
    }
    playerList.appendChild(card);
  }

  if (game.players.length < GAME_DATA.settings.maxPlayers) {
    const slot = document.createElement("li");
    slot.className = "add-slot";
    slot.innerHTML =
      '<button class="add-player" type="button">' +
      '<svg class="icon icon--lg" aria-hidden="true"><use href="#i-plus"/></svg>Add player</button>';
    slot.querySelector("button").addEventListener("click", addPlayer);
    playerList.appendChild(slot);
  }
  // note left down corner
  document.querySelector("#player-count").textContent =
    game.players.length +
    " of " +
    GAME_DATA.settings.maxPlayers +
    " players added";

  showScreen("players");
}

function addPlayer() {
  game.players.push({ number: game.players.length + 1, score: 0 });
  showPlayers();
}

function removePlayer() {
  game.players.pop();
  showPlayers();
}

// filling the note in subject menu
function updateSummary() {
  const players = game.players.length;
  const total = players * game.questionsPerPlayer;
  const maxPoints =
    game.questionsPerPlayer * GAME_DATA.settings.pointsPerCorrectAnswer;
  let word = " players";
  if (players === 1) word = " player";
  document.querySelector("#summary").textContent =
    players +
    word +
    " × " +
    game.questionsPerPlayer +
    " questions = " +
    total +
    " questions · up to " +
    maxPoints +
    " points each";
}
function showSubject() {
  updateSummary();
  showScreen("subject");
}
//radio buttons update of the note
const subjectRadios = document.querySelectorAll('input[name="subject"]');
for (let i = 0; i < subjectRadios.length; i++) {
  subjectRadios[i].addEventListener("change", function () {
    game.subjectId = subjectRadios[i].value;
    updateSummary();
  });
}

const lengthRadios = document.querySelectorAll('input[name="questions"]');
for (let i = 0; i < lengthRadios.length; i++) {
  lengthRadios[i].addEventListener("change", function () {
    game.questionsPerPlayer = Number(lengthRadios[i].value);
    updateSummary();
  });
}
function startGame() {
  const subjectId = document.querySelector(
    'input[name="subject"]:checked',
  ).value;
  game.questionsPerPlayer = Number(
    document.querySelector('input[name="questions"]:checked').value,
  );

  // loops thru every "subjects" array to find the right one
  const subject = GAME_DATA.subjects.find(function (item) {
    return item.id === subjectId;
  });

  // pool becomes the array of questions in the right subjects array element
  let pool = subject.questions;
  if (subject.mixOf) {
    pool = [];
    for (let i = 0; i < GAME_DATA.subjects[0].questions.length; i++) {
      pool.push(GAME_DATA.subjects[0].questions[i]);
      pool.push(GAME_DATA.subjects[1].questions[i]);
      pool.push(GAME_DATA.subjects[2].questions[i]);
    }
  }
  const total = game.questionsPerPlayer * game.players.length;
  game.questionQueue = pool.slice(0, total);
  for (let i = 0; i < game.players.length; i++) {
    game.players[i].score = 0;
  }
  game.turnIndex = 0;
  game.history = [];
  showTurn();
  showScreen("game");
}
document.querySelector("#start-game").addEventListener("click", startGame);

function currentPlayer() {
  return game.players[game.turnIndex % game.players.length];
}

// one turn
const answersBox = document.querySelector("#answers");
const submitButton = document.querySelector("#action-button");
function showTurn() {
  const question = game.questionQueue[game.turnIndex];
  const player = currentPlayer();
  game.selectedIndex = null;

  //filling notes
  document.querySelector("#game").className = "screen player-" + player.number;
  document.querySelector("#game-title").innerHTML =
    SMILEY + "It's Player " + player.number + "'s turn";
  document.querySelector("#game-meta").textContent =
    "Question " + (game.turnIndex + 1) + " out of " + game.questionQueue.length;
  document.querySelector("#score-value").textContent = player.score;
  document.querySelector("#question-text").textContent = question.question;

  answersBox.replaceChildren(); //empty answers list from last game
  submitButton.disabled = true;
  for (let i = 0; i < question.answers.length; i++) {
    const text = question.answers[i];
    const label = document.createElement("label"); // label cuz it makes clicking anywhere possible
    label.className = "answer";
    label.innerHTML =
      '<input class="answer__input visually-hidden" type="radio" name="answer">' +
      '<span class="answer__body"><span class="answer__key">' +
      (i + 1) +
      "</span>" +
      '<span class="answer__text"></span></span>';
    label.querySelector(".answer__text").textContent = text;
    label.querySelector("input").addEventListener("change", function () {
      game.selectedIndex = i;
      submitButton.disabled = false; // submit works as soon as something is picked
    });
    answersBox.appendChild(label);
  }
  startTimer();
}
submitButton.addEventListener("click", finishTurn);

let timerId = null; // the id that setInterval gives us
let deadline = 0;
function startTimer() {
  stopTimer();
  deadline = Date.now() + GAME_DATA.settings.secondsPerQuestion * 1000;
  timerId = setInterval(tick, 50);
  tick();
}
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function tick() {
  const total = GAME_DATA.settings.secondsPerQuestion * 1000;
  const msLeft = Math.max(0, deadline - Date.now()); // never below 0

  document
    .querySelector("#timer")
    .style.setProperty("--time-left", msLeft / total);
  document.querySelector("#timer-number").textContent = Math.ceil(
    msLeft / 1000,
  );

  if (msLeft === 0) {
    finishTurn(); // time is up: send what is selected (maybe nothing)
  }
}
function finishTurn() {
  stopTimer();
  const player = currentPlayer();
  const question = game.questionQueue[game.turnIndex];
  // +10
  if (game.selectedIndex === question.correct) {
    player.score += GAME_DATA.settings.pointsPerCorrectAnswer;
  }
  // for review
  game.history.push({
    playerIndex: game.turnIndex % game.players.length,
    selectedIndex: game.selectedIndex,
  });

  game.turnIndex += 1;
  if (game.turnIndex < game.questionQueue.length) {
    showTurn();
  } else {
    finishGame();
  }
}

function finishGame() {
  showResults(); // Build the winner banner and standings
  showReview();
  showScreen("results"); // Switch the screen
}
function showResults() {
  const sorted = [];
  for (let i = 0; i < game.players.length; i++) {
    sorted.push(game.players[i]);
  }
  sorted.sort(function (a, b) {
    return b.score - a.score;
  });

  const highestScore = sorted[0].score;
  const winners = [];
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].score === highestScore) {
      winners.push(sorted[i]);
    }
  }
  //'and' if multiple winners
  let winnerNames = "";
  for (let i = 0; i < winners.length; i++) {
    if (i > 0) {
      winnerNames += ' <span class="winners__and">and</span> ';
    }
    winnerNames +=
      '<span class="winner player-' +
      winners[i].number +
      '">' +
      '<svg class="shape shape--lg" aria-hidden="true"><use href="#s-smiley"/></svg>' +
      "Player " +
      winners[i].number +
      "</span>";
  }
  document.querySelector("#results-title").innerHTML = winnerNames;

  if (winners.length === 1) {
    document.querySelector("#winners-label").textContent = "Game over · Winner";
    document.querySelector("#winners-text").textContent =
      "Won with " + highestScore + " points.";
  } else {
    document.querySelector("#winners-label").textContent =
      "Game over · Winners";
    document.querySelector("#winners-text").textContent =
      "Tied on " + highestScore + " points.";
  }

  const standings = document.querySelector("#standings");
  standings.replaceChildren();
  let rank = 1;
  const maxPoints =
    game.questionsPerPlayer * GAME_DATA.settings.pointsPerCorrectAnswer; //for the bars
  for (let i = 0; i < sorted.length; i++) {
    // 1,1,1,4 1,1,3
    if (i > 0 && sorted[i].score < sorted[i - 1].score) {
      rank = i + 1;
    }
    let percent = 0;
    if (maxPoints > 0) {
      percent = Math.round((sorted[i].score / maxPoints) * 100);
    }
    const row = document.createElement("li");
    row.className = "standing player-" + sorted[i].number;
    row.innerHTML =
      '<span class="standing__pos">' +
      rank +
      "</span>" +
      SMILEY +
      '<div class="standing__main">' +
      '<span class="standing__name">Player ' +
      sorted[i].number +
      "</span>" +
      '<div class="bar"><div class="bar__fill"></div></div>' +
      "</div>" +
      '<span class="standing__score">' +
      sorted[i].score +
      "<small>pts</small></span>";

    row.querySelector(".bar__fill").style.setProperty("--pct", percent + "%");
    standings.appendChild(row);
  }
}

function showReview() {
  const grid = document.querySelector("#review-grid");
  grid.replaceChildren();
  grid.dataset.players = game.players.length;
  document.querySelector("#review-meta").textContent =
    game.questionQueue.length + " questions"; //top right
  for (let number = 0; number < game.questionQueue.length; number++) {
    const question = game.questionQueue[number];
    const record = game.history[number];
    const player = game.players[record.playerIndex];
    const card = document.createElement("article");
    card.className = "qcard player-" + player.number;
    card.innerHTML =
      '<p class="qcard__meta">' +
      SMILEY +
      "Q" +
      (number + 1) +
      " · Player " +
      player.number +
      '</p><h2 class="qcard__question"></h2><ul class="answer-list"></ul>';
    card.querySelector(".qcard__question").textContent = question.question;
    const list = card.querySelector(".answer-list");
    for (let index = 0; index < question.answers.length; index++) {
      const text = question.answers[index];
      const row = document.createElement("li");
      row.className = "review-answer";
      if (index === question.correct) row.classList.add("is-correct");
      if (index === record.selectedIndex) row.classList.add("is-picked");

      let tickHtml = "";
      if (index === question.correct) {
        tickHtml =
          '<svg class="tick" aria-hidden="true"><use href="#tick"/></svg>';
      }

      let pickedHtml = "";
      if (index === record.selectedIndex) {
        pickedHtml =
          '<span class="picked">' + SMILEY + "P" + player.number + "</span>";
      }

      row.innerHTML =
        '<span class="review-answer__key">' +
        (index + 1) +
        "</span>" +
        '<span class="review-answer__text"></span>' +
        tickHtml +
        pickedHtml;

      row.querySelector(".review-answer__text").textContent = text;

      list.appendChild(row);
    }
    if (record.selectedIndex === null) {
      const note = document.createElement("p");
      note.className = "qcard__note";
      note.textContent = "No answer was given in time.";
      card.appendChild(note);
    }

    grid.appendChild(card);
  }
}

const themeButtons = document.querySelectorAll("[data-theme-toggle]");
for (let i = 0; i < themeButtons.length; i++) {
  const button = themeButtons[i];
  button.addEventListener("click", function () {
    if (document.documentElement.dataset.theme === "dark") {
      document.documentElement.dataset.theme = "light";
    } else {
      document.documentElement.dataset.theme = "dark";
    }
  });
}
