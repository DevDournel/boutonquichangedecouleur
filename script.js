document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.getElementById("btn");

  bouton.addEventListener("mouseover", () => {
    alert("Le bouton a été cliqué !");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("change-color-btn");
  const colorBox = document.getElementById("color-box");

  const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];

  button.addEventListener("mouseover", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    colorBox.style.backgroundColor = randomColor;
  });
});
document.getElementById("DOMContentLoaded", () => {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  changeColorBtn.getElementById("mouseover", () => {
    colorBox.style.backgroundColor = "red";
  });
});

function getRandomColor() {
  const hex = Math.floor(Math.random() * 0xFFFFFF).toString(16);
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomColor() {
  const hex = Math.floor(Math.random() * 0xFFFFFF).toString(16);
  return `#${hex.padStart(6, "0")}`;
}

fonction