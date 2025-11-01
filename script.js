let imgInput = document.getElementById("img-input");
let sumInput = document.getElementById("sum-input");
let carInput = document.getElementById("car-input");
let comentInput = document.getElementById("coment-input");
let starsInput = document.getElementById("stars-input");
let btnTextInput = document.getElementById("btn-text-input");
let addBtn = document.getElementById("add-btn");

let img = document.getElementById("img-todo");
let sum = document.getElementById("sum-todo");
let car = document.getElementById("car-todo");
let coment = document.getElementById("coment-todo");
let stars = document.getElementById("stars-todo");
let btn_kor = document.getElementById("btn-korzina-todo");

addBtn.onclick = () => {
  if (imgInput.value.trim() !== "") {
    img.src = imgInput.value;
  }

  sum.textContent =  sumInput.value + " ₽";
  car.textContent = carInput.value;
  coment.textContent =  comentInput.value;
  stars.textContent =  starsInput.value;
  btn_kor.textContent = btnTextInput.value;
};