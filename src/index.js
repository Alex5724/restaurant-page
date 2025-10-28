import "./style.css";
import menuPage from "./menu.js";
import mainPage from "./home.js";
import contactPage from "./contact.js";

mainPage();

const homeBtn = document.querySelector('#home');
const menuBtn = document.querySelector('#menu');
const contactBtn = document.querySelector('#contact');
const content = document.querySelector('#content');

homeBtn.addEventListener('click', () => {
    content.innerHTML = '';
    mainPage();
});

menuBtn.addEventListener('click', () => {
    content.innerHTML = '';
    menuPage();
});

contactBtn.addEventListener('click', () => {
    content.innerHTML = '';
    contactPage();
});