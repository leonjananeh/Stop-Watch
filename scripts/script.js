// --------------------
// Selectors
// --------------------
const $title = document.getElementById("title");
const $reset = document.getElementById("reset");
const $start = document.getElementById("start");
const $lap = document.getElementById("lap");
const $stop = document.getElementById("stop");
const $dot = document.getElementById("dot");
const $colon = document.getElementById("colon");
const $table = document.getElementById("table");
// -------------------- display --------------------
const $deciseconds = document.getElementById("deciseconds");
const $seconds = document.getElementById("seconds");
const $minutes = document.getElementById("minutes");

// --------------------
// Variables
// --------------------
let starter;
let lapStarter;

let showColon;
let colonTimeout;

let redTitle;
let titleTimeout;

let lapTimeData;
let totalTimeData;

let deciseconds = 0;
let seconds = 0;
let minutes = 0;
let cnt = 1;

let lapDeciSecond = 0;
let lapSeconds = 0;
let lapMinutes = 0;

let data = JSON.parse(localStorage.getItem("timer")) || [];

// --------------------
// Event Listeners
// --------------------
$reset.addEventListener("click", reset);
$start.addEventListener("click", start);
$lap.addEventListener("click", lap);
$stop.addEventListener("click", stop);

document.addEventListener("DOMContentLoaded", loadSavedData);
// --------------------
// Functions
// --------------------

// -------------------- reset --------------------
function reset() {
  $reset.setAttribute("disabled", true);
  $reset.classList.add("hide");
  $table.classList.add("hide");

  $title.style.color = "var(--text-color)";

  deciseconds = 0;
  seconds = 0;
  minutes = 0;

  $deciseconds.textContent = "00";
  $seconds.textContent = "00";
  $minutes.textContent = "00";

  removeLaps();

  data = [];
  localStorage.removeItem("timer");
  localStorage.removeItem("currentClock");
}

// -------------------- start --------------------
function start() {
  $reset.removeAttribute("disabled");
  $start.classList.add("hide");
  $reset.classList.add("hide");
  $lap.classList.remove("hide");
  $stop.classList.remove("hide");

  clearInterval(starter);
  clearInterval(lapStarter);

  counter();
  starter = setInterval(updateDisplay, 10);
  lapStarter = setInterval(lapCounter, 10);
}

// -------------------- stop --------------------
function stop() {
  $start.classList.remove("hide");
  $reset.classList.remove("hide");
  $lap.classList.add("hide");
  $stop.classList.add("hide");

  clearInterval(showColon);
  clearInterval(redTitle);
  clearInterval(starter);
  clearInterval(lapStarter);

  clearTimeout(titleTimeout);
  clearTimeout(colonTimeout);

  $colon.style.color = "var(--text-color)";
  $dot.style.color = "var(--text-color)";

  $table.classList.remove("hide");

  madeTable();
  addTime();

  const currentClock = { minutes, seconds, deciseconds };
  localStorage.setItem("currentClock", JSON.stringify(currentClock));
}

// -------------------- lap --------------------
function lap() {
  $table.classList.remove("hide");
  madeTable();
  addTime();
}

function madeTable() {
  const lapTable = document.querySelector("table");

  let tbody = lapTable.querySelector("tbody");
  if (!tbody) {
    tbody = document.createElement("tbody");
    tbody.id = "tbody";
    lapTable.appendChild(tbody);
  }

  const newRow = document.createElement("tr");

  const lapId = document.createElement("td");
  lapId.textContent = cnt;
  newRow.appendChild(lapId);
  cnt++;

  const lapTime = document.createElement("td");
  lapTimeData = `${addZero(lapMinutes)}:${addZero(lapSeconds)}:${addZero(lapDeciSecond)}`;
  lapTime.textContent = lapTimeData;

  lapDeciSecond = 0;
  lapSeconds = 0;
  lapMinutes = 0;
  newRow.appendChild(lapTime);

  const lapTotal = document.createElement("td");
  totalTimeData = `${addZero(minutes)}:${addZero(seconds)}:${addZero(deciseconds)}`;
  lapTotal.textContent = totalTimeData;
  newRow.appendChild(lapTotal);

  tbody.appendChild(newRow);
}

function removeLaps() {
  const tbody = document.getElementById("tbody");
  if (tbody) {
    tbody.remove();
    lapDeciSecond = 0;
    lapSeconds = 0;
    lapMinutes = 0;
  }
  cnt = 1;
}

// -------------------- counter --------------------
function counter() {
  clearInterval(showColon);
  clearInterval(redTitle);

  showColon = setInterval(() => {
    $colon.style.color = "var(--base-color)";
    $dot.style.color = "var(--base-color)";
    colonTimeout = setTimeout(() => {
      $colon.style.color = "var(--text-color)";
      $dot.style.color = "var(--text-color)";
    }, 500);
  }, 1000);

  redTitle = setInterval(() => {
    $title.style.color = "var(--red)";
    titleTimeout = setTimeout(() => {
      $title.style.color = "var(--text-color)";
    }, 500);
  }, 1000);
}

// ----------------------------------- display -----------------------------------
function addZero(num) {
  if (num <= 9) return `0${num}`;
  return num;
}

function lapCounter() {
  lapDeciSecond++;

  if (lapDeciSecond === 100) {
    lapSeconds++;
    lapDeciSecond = 0;
  }
  if (lapSeconds === 60) {
    lapMinutes++;
    lapSeconds = 0;
  }
  if (lapMinutes === 60) {
    stop();
  }
}

function updateDisplay() {
  deciseconds++;

  if (deciseconds === 100) {
    seconds++;
    deciseconds = 0;
  }
  if (seconds === 60) {
    minutes++;
    seconds = 0;
  }
  if (minutes === 60) {
    stop();
  }
  $deciseconds.textContent = addZero(deciseconds);
  $seconds.textContent = addZero(seconds);
  $minutes.textContent = addZero(minutes);
}

// -------------------- Local Storage --------------------
function addTime() {
  const timeData = {
    id: cnt - 1,
    time: lapTimeData,
    totalTime: totalTimeData,
  };

  data.push(timeData);
  saveTimeInLocalStorage();
}

function removeTime(id) {
  data = data.filter((elem) => elem.id !== id);
  saveTimeInLocalStorage();
}

function saveTimeInLocalStorage() {
  localStorage.setItem("timer", JSON.stringify(data));
}

// -------------------- load data --------------------
function loadSavedData() {
  const savedClock = JSON.parse(localStorage.getItem("currentClock"));
  if (savedClock) {
    minutes = savedClock.minutes;
    seconds = savedClock.seconds;
    deciseconds = savedClock.deciseconds;

    $minutes.textContent = addZero(minutes);
    $seconds.textContent = addZero(seconds);
    $deciseconds.textContent = addZero(deciseconds);
  }

  if (data.length === 0) {
    $table.classList.add("hide");
    return;
  }

  $table.classList.remove("hide");
  $reset.classList.remove("hide");
  $reset.removeAttribute("disabled");

  const lapTable = document.querySelector("table");
  let tbody = document.getElementById("tbody");

  if (!tbody) {
    tbody = document.createElement("tbody");
    tbody.id = "tbody";
    lapTable.appendChild(tbody);
  }

  data.forEach((item) => {
    const newRow = document.createElement("tr");

    const lapId = document.createElement("td");
    lapId.textContent = item.id;
    newRow.appendChild(lapId);

    const lapTime = document.createElement("td");
    lapTime.textContent = item.time;
    newRow.appendChild(lapTime);

    const lapTotal = document.createElement("td");
    lapTotal.textContent = item.totalTime;
    newRow.appendChild(lapTotal);

    tbody.appendChild(newRow);
  });

  cnt = data.length + 1;
}
// --------------------  --------------------
