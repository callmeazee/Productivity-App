const cards = document.querySelectorAll(".elem");
const fullPage = document.querySelectorAll(".fullElem");
const backBtn = document.querySelectorAll(".backBtn");

cards.forEach((card, idx) => {
  // console.log(elem)
  card.addEventListener("click", () => {
    fullPage[idx].style.display = "block";
  });
});
backBtn.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    fullPage[idx].style.display = "none";
  });
});
