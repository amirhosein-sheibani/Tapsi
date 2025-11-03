const navBar = document.querySelector(".nav");
console.log(navBar);
const navToggler = document.querySelector(".nav__toggler");

navToggler.addEventListener("click", () => {
    navBar.classList.toggle("nav__expanded");
});