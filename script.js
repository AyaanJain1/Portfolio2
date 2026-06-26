const loader = document.getElementById("loader");
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progressBar");
const cards = document.querySelectorAll(".card");

/* LOADER */
window.addEventListener("load", () => {
setTimeout(() => loader.classList.add("loaded"), 1000);
});

/* SCROLL BAR */
window.addEventListener("scroll", () => {
const scrollTop = document.documentElement.scrollTop;
const height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

progressBar.style.width = (scrollTop / height) * 100 + "%";

/* NAV */
navbar.classList.toggle("scrolled", window.scrollY > 60);
});

/* REVEAL */
const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
},{threshold:0.2});

cards.forEach(c => observer.observe(c));

/* TILT */
cards.forEach(card => {
card.addEventListener("mousemove", e => {
const rect = card.getBoundingClientRect();
const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.transform =
`perspective(1000px)
rotateX(${-(y-rect.height/2)/20}deg)
rotateY(${(x-rect.width/2)/20}deg)
scale(1.03)`;
});

card.addEventListener("mouseleave", () => {
card.style.transform = "none";
});
});