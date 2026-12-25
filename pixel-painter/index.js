//#region HTML Elements
const titleContainer = document.querySelectorAll(".title-container");
const mainContainer = document.querySelectorAll(".main-container");

const colorSelectors = document.querySelectorAll(".color-selectors");
const gridContainer = document.querySelector(".grid-container");
const hoverText = document.getElementById("hover-text");

const eraser = document.getElementById("eraser");

//#endregion

run();

function run() {
  mainContainer.forEach((el) => {
  el.style.visibility = "hidden";
  });
  
  setTimeout(() => {
    titleContainer.forEach((el) => {
      el.style.color = "transparent";
      el.style.visibility = "hidden";
    });
  }, 750)
  
  setTimeout(() => {
    mainContainer.forEach((el) => {
      el.style.visibility = "visible";
    });
  }, 1500);

}

for (let i = 0; i < 750; i++) {
  const cell = document.createElement("div");
  cell.classList = `grid-item grid-item-${i}`;
  gridContainer.appendChild(cell);
}

const gridItems = document.querySelectorAll(".grid-item");
let isMouseDown = false;
let activeSelector = colorSelectors[0];

colorSelectors.forEach((el) => {
  el.addEventListener("click", (e) => {
    activeSelector = el;

    if (e.detail > 0) e.preventDefault();
  });

  el.addEventListener("dblclick", () => {
    el.showPicker();
    
    if (el !== eraser) {
      hoverText.style.color = "transparent";
    }
  });

});


function setColor(e) {
  e.target.style.backgroundColor = activeSelector.value;
}

function handleMouseDown(e) {
  if (e.button !== 0) return;
  e.preventDefault();
  isMouseDown = true
  setColor(e)
}

function handleMouseMove(e) {
  if (isMouseDown) {
    setColor(e)
  }
}

function handleMouseUp() {
  isMouseDown = false;
}


for (let i = 0; i < gridItems.length; i++) {
  gridItems[i].addEventListener("mousedown", handleMouseDown);
  gridItems[i].addEventListener("mousemove", handleMouseMove);
}
document.addEventListener("mouseup", handleMouseUp);


function resetGrid() {
  gridItems.forEach((el) => {
    el.style.backgroundColor = "white";
  });
}

