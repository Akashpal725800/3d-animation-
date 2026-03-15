const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".content a");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

/* mouse tilt */

cards.forEach(card => {

card.addEventListener("mousemove", e => {

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const centerX = rect.width / 2;
const centerY = rect.height / 2;

const rotateX = -(y - centerY) / 15;
const rotateY = (x - centerX) / 15;

card.style.transform =
`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

});

card.addEventListener("mouseleave", () => {

card.style.transform = "rotateX(0) rotateY(0) scale(1)";

});

});

/* button click */

buttons.forEach(btn => {

btn.addEventListener("click", function(e){

e.preventDefault();

/* ripple */

let ripple = document.createElement("span");
ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{
ripple.remove();
},600);

/* popup */

popup.classList.add("active");

});

});

/* close popup */

closeBtn.addEventListener("click",()=>{

popup.classList.remove("active");

});