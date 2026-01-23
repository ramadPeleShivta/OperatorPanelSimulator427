const PASSWORD = "skylark";

let engineOn = false;
let altitude = 0;
let speed = 0;

function login() {
  const val = document.getElementById("password").value;
  if (val === PASSWORD) {
    location.href = "AppPage.html";
  } else {
    document.getElementById("error").innerText = "סיסמה שגויה";
  }
}

function update() {
  document.getElementById("altitude").innerText = altitude;
  document.getElementById("speed").innerText = speed;
}

function toggleEngine() {
  engineOn = !engineOn;
  document.getElementById("status").innerText = engineOn ? "מנוע פועל" : "כבוי";
}

function takeOff() {
  if (!engineOn) return;
  altitude = 300;
  speed = 60;
  document.getElementById("status").innerText = "באוויר";
  update();
}

function land() {
  altitude = 0;
  speed = 0;
  document.getElementById("status").innerText = "נחת";
  update();
}

function emergency() {
  altitude = 0;
  speed = 0;
  document.getElementById("status").innerText = "חירום";
  update();
}