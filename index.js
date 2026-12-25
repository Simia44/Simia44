//#region HTML Elements
const highHatAudio = new Audio("audio/1_hi_hat.wav");
const snareAudio = new Audio("audio/2_snare.wav");
const crashAudio = new Audio("audio/3_crash.wav");
const bassAudio = new Audio("audio/4_bass.wav");
const highTomAudio = new Audio("audio/5_high_tom.wav");
const midTomAudio = new Audio("audio/6_mid_tom.wav");
const rideAudio = new Audio("audio/7_ride.wav");
const floorTomAudio = new Audio("audio/8_floor_tom.wav");

const drumkit = document.querySelectorAll(".drumkit");
const highHat = document.getElementById("high-hat");
const snare = document.getElementById("snare");
const crash = document.getElementById("crash");
const bass = document.getElementById("bass");
const highTom = document.getElementById("high-tom");
const midTom = document.getElementById("mid-tom");
const ride = document.getElementById("ride");
const floorTom = document.getElementById("floor-tom");

const showKeybindsBtn = document.getElementById("show-keybinds-btn");
const hideKeybindsBtn = document.getElementById("hide-keybinds-btn");
const keybindText = document.getElementById("keybind");
//#endregion

hideKeybindsBtn.style.visibility = "hidden";

function playSound(drum) {
  if (drum === "highHat") {
    highHatAudio.currentTime = 0;
    highHatAudio.play();
  } else if (drum === "snare") {
    snareAudio.currentTime = 0;
    snareAudio.play();
  } else if (drum === "crash") {
    crashAudio.currentTime = 0;
    crashAudio.play();
  } else if (drum === "bass") {
    bassAudio.currentTime = 0;
    bassAudio.play();
  } else if (drum === "highTom") {
    highTomAudio.currentTime = 0;
    highTomAudio.play();
  } else if (drum === "midTom") {
    midTomAudio.currentTime = 0;
    midTomAudio.play();
  } else if (drum === "ride") {
    rideAudio.currentTime = 0;
    rideAudio.play();
  } else if (drum === "floorTom") {
    floorTomAudio.currentTime = 0;
    floorTomAudio.play();
  }
}

document.addEventListener("keydown", (e) => {
  
  if (e.key === "q") {
    highHatAudio.currentTime = 0;
    highHatAudio.play();
    highHat.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "j") {
    snareAudio.currentTime = 0;
    snareAudio.play();
    snare.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "w") {
    crashAudio.currentTime = 0;
    crashAudio.play();
    crash.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "e") {
    bassAudio.currentTime = 0;
    bassAudio.play();
    bass.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "i") {
    highTomAudio.currentTime = 0;
    highTomAudio.play();
    highTom.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "k") {
    midTomAudio.currentTime = 0;
    midTomAudio.play();
    returnScale();
    midTom.style.transform = "scale(1.1)"
  } else if (e.key === "o") {
    rideAudio.currentTime = 0;
    rideAudio.play();
    ride.style.transform = "scale(1.1)"
    returnScale();
  } else if (e.key === "l") {
    floorTomAudio.currentTime = 0;
    floorTomAudio.play();
    floorTom.style.transform = "scale(1.1)"
    returnScale();
  };
  function returnScale() {
    setTimeout(() => {
      drumkit.forEach((el) => {
        el.style.transform = "scale(1.0)"
      })
    }, 100)
  }
})

//Hover & Click scale not working once keybind has been pressed

function showKeybinds() {
  keybindText.style.visibility = "visible";
  showKeybindsBtn.style.visibility = "hidden";
  hideKeybindsBtn.style.visibility = "visible";
}

function hideKeybinds() {
  keybindText.style.visibility = "hidden"
  hideKeybindsBtn.style.visibility = "hidden";
  showKeybindsBtn.style.visibility = "visible";
}