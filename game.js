// state object
const game = {
  players: [
    { number: 1, name: "", score: 0 },
    { number: 2, name: "", score: 0 },
  ],
  // the HTML decides the default (the radio button with "checked")
  questionsPerPlayer: Number(
    document.querySelector('input[name="questions"]:checked').value,
  ),
  questionQueue: [],
  turnIndex: 0,
  selectedIndex: null,
  submitted: false, // true when the turn is finished and the result is shown
  history: [],
};

// SMALL HELPERS
// the name to show: what was typed, or "Player 1", "Player 2" ...
function playerName(player) {
  return player.name.trim() || "Player " + player.number;
}

function findSubject(id) {
  return GAME_DATA.subjects.find(function (item) {
    return item.id === id;
  });
}

// returns a shuffled COPY of a list, the original stays as it is
function shuffle(list) {
  const copy = [];
  for (let i = 0; i < list.length; i++) {
    copy.push(list[i]);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // random place from 0 to i
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// a copy of a question with its answers in a random order
// (the position of the right answer is worked out again)
function prepareQuestion(original) {
  const positions = [];
  for (let i = 0; i < original.answers.length; i++) {
    positions.push(i);
  }
  const order = shuffle(positions);
  const answers = [];
  let correct = 0;
  for (let i = 0; i < order.length; i++) {
    answers.push(original.answers[order[i]]);
    if (order[i] === original.correct) {
      correct = i;
    }
  }
  return {
    question: original.question,
    answers: answers,
    correct: correct,
    explanation: original.explanation,
  };
}

// Change screens
function showScreen(id) {
  const screens = document.querySelectorAll(".screen");
  for (let i = 0; i < screens.length; i++) {
    screens[i].hidden = screens[i].id !== id;
  }
  // move the keyboard focus to the heading of the new screen
  const heading = document.querySelector("#" + id + "-title");
  heading.setAttribute("tabindex", "-1");
  heading.focus();
}
document.querySelectorAll("[data-goto]").forEach(function (button) {
  button.addEventListener("click", function (event) {
    event.preventDefault();
    stopTimer(); // leaving a running game must not leave the timer running
    const target = button.dataset.goto;
    if (target === "players") showPlayers();
    else if (target === "subject") showSubject();
    else showScreen(target);
  });
});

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
      "</div>" +
      '<label class="player-card__name-label" for="name-' +
      player.number +
      '">Name</label>' +
      '<input class="field-input" id="name-' +
      player.number +
      '" type="text" maxlength="20" placeholder="Player ' +
      player.number +
      '">';

    // the typed name is saved in the player record
    const nameInput = card.querySelector("input");
    nameInput.value = player.name; // set as a value, never as HTML
    nameInput.addEventListener("input", function () {
      player.name = nameInput.value;
    });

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
  game.players.push({ number: game.players.length + 1, name: "", score: 0 });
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
// the length radio buttons update the note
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
  const subject = findSubject(subjectId);

  // pool = all questions we may use, in a random order
  let pool = [];
  if (subject.mixOf) {
    // Mixed: shuffle every subject in the mixOf list, then take one question
    // from each of them in turn
    const lists = [];
    let longest = 0;
    for (let s = 0; s < subject.mixOf.length; s++) {
      const list = shuffle(findSubject(subject.mixOf[s]).questions);
      lists.push(list);
      if (list.length > longest) longest = list.length;
    }
    for (let i = 0; i < longest; i++) {
      for (let s = 0; s < lists.length; s++) {
        if (i < lists[s].length) {
          pool.push(lists[s][i]);
        }
      }
    }
  } else {
    pool = shuffle(subject.questions);
  }

  // the first "total" questions of the pool, each with shuffled answers
  const total = game.questionsPerPlayer * game.players.length;
  game.questionQueue = [];
  for (let i = 0; i < total; i++) {
    game.questionQueue.push(prepareQuestion(pool[i]));
  }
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
  game.submitted = false;

  //filling notes
  document.querySelector("#game").className = "screen player-" + player.number;
  const title = document.querySelector("#game-title");
  title.innerHTML = SMILEY;
  title.append("It's " + playerName(player) + "'s turn"); // append adds plain text, so a typed name is safe
  document.querySelector("#game-meta").textContent =
    "Question " + (game.turnIndex + 1) + " out of " + game.questionQueue.length;
  document.querySelector("#score-value").textContent = player.score;
  document.querySelector("#question-text").textContent = question.question;

  answersBox.replaceChildren(); //empty answers list from last turn
  answersBox.classList.remove("is-locked", "is-revealed");
  document.querySelector("#reveal").classList.remove("is-visible");
  submitButton.textContent = "Submit answer";
  submitButton.disabled = true;
  document.querySelector("#action-note").textContent =
    "Pick an answer, then press Submit (Enter). You can change it until time runs out.";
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
// the same button has two jobs: Submit first, then Next
submitButton.addEventListener("click", function () {
  if (game.submitted) {
    nextTurn();
  } else {
    finishTurn();
  }
});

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
    finishTurn(true); // time is up: send what is selected (maybe nothing)
  }
}

// timedOut is true when the timer ended the turn, and empty when Submit did
function finishTurn(timedOut) {
  if (game.submitted) return; // a turn can only finish once
  game.submitted = true;
  stopTimer();
  const player = currentPlayer();
  const question = game.questionQueue[game.turnIndex];
  const correct = game.selectedIndex === question.correct;
  // +10
  if (correct) {
    player.score += GAME_DATA.settings.pointsPerCorrectAnswer;
  }
  // for review
  game.history.push({
    playerIndex: game.turnIndex % game.players.length,
    selectedIndex: game.selectedIndex,
  });
  showReveal(question, correct, timedOut);
}

// adds the tick or cross picture at the end of an answer card
function addMark(card, symbolId) {
  const mark = document.createElement("span");
  mark.innerHTML =
    '<svg class="answer__icon" aria-hidden="true"><use href="#' +
    symbolId +
    '"/></svg>';
  card.querySelector(".answer__body").appendChild(mark);
}

// shows if the answer was right, the right answer and the explanation
function showReveal(question, correct, timedOut) {
  answersBox.classList.add("is-locked", "is-revealed");
  const cards = answersBox.querySelectorAll(".answer");
  for (let i = 0; i < cards.length; i++) {
    cards[i].querySelector("input").disabled = true;
    if (i === question.correct) {
      cards[i].classList.add("is-correct");
      addMark(cards[i], "tick");
    } else if (i === game.selectedIndex) {
      cards[i].classList.add("is-wrong");
      addMark(cards[i], "cross");
    } else {
      cards[i].classList.add("is-dim");
    }
  }

  let kind = "wrong";
  let message = "Wrong answer.";
  let detail = "The right answer is " + question.answers[question.correct] + ".";
  if (correct) {
    kind = "correct";
    message =
      "Correct! +" + GAME_DATA.settings.pointsPerCorrectAnswer + " points.";
    detail = "";
  } else if (game.selectedIndex === null) {
    kind = "timeout";
    message = "No answer was sent.";
  }
  if (timedOut) message = "Time's up! " + message;

  const reveal = document.querySelector("#reveal");
  reveal.dataset.kind = kind;
  const status = document.querySelector("#reveal-status");
  status.innerHTML = "<strong></strong> <span></span>";
  status.querySelector("strong").textContent = message;
  status.querySelector("span").textContent = detail;
  document.querySelector("#reveal-text").textContent = question.explanation;
  reveal.classList.add("is-visible");
  document.querySelector("#score-value").textContent = currentPlayer().score;

  // the button becomes Next. It stays off for half a second, so a quick
  // double click on Submit cannot skip the result
  if (game.turnIndex === game.questionQueue.length - 1) {
    submitButton.textContent = "See results";
  } else {
    submitButton.textContent = "Next question";
  }
  submitButton.disabled = true;
  setTimeout(function () {
    if (game.submitted) submitButton.disabled = false;
  }, 500);
  document.querySelector("#action-note").textContent =
    "Take your time, then press the button (or Enter).";
}

function nextTurn() {
  game.turnIndex += 1;
  if (game.turnIndex < game.questionQueue.length) {
    showTurn();
  } else {
    finishGame();
  }
}

// KEYBOARD: keys 1 to 4 pick an answer, Enter presses the button
document.addEventListener("keydown", function (event) {
  if (document.querySelector("#game").hidden) return; // only on the game screen
  if (event.repeat) return; // holding a key down does nothing
  const tag = event.target.tagName;
  if (tag === "BUTTON" || tag === "A") return; // they already react to Enter
  if (event.target.type === "text") return; // someone is typing a name

  if (event.key === "Enter") {
    if (!submitButton.disabled) submitButton.click();
    return;
  }
  const index = Number(event.key) - 1; // key "1" is answer number 0
  const cards = answersBox.querySelectorAll(".answer");
  if (index >= 0 && index < cards.length && !game.submitted) {
    cards[index].querySelector("input").click();
  }
});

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
  const resultsTitle = document.querySelector("#results-title");
  resultsTitle.replaceChildren();
  for (let i = 0; i < winners.length; i++) {
    if (i > 0) {
      const and = document.createElement("span");
      and.className = "winners__and";
      and.textContent = "and";
      resultsTitle.append(" ");
      resultsTitle.appendChild(and);
      resultsTitle.append(" ");
    }
    const winner = document.createElement("span");
    winner.className = "winner player-" + winners[i].number;
    winner.innerHTML =
      '<svg class="shape shape--lg" aria-hidden="true"><use href="#s-smiley"/></svg>';
    winner.append(playerName(winners[i])); // plain text, so a typed name is safe
    resultsTitle.appendChild(winner);
  }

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
      '<span class="standing__name"></span>' +
      '<div class="bar"><div class="bar__fill"></div></div>' +
      "</div>" +
      '<span class="standing__score">' +
      sorted[i].score +
      "<small>pts</small></span>";

    row.querySelector(".standing__name").textContent = playerName(sorted[i]);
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
      '</p><h2 class="qcard__question"></h2><ul class="answer-list"></ul>';
    card
      .querySelector(".qcard__meta")
      .append("Q" + (number + 1) + " · " + playerName(player));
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
