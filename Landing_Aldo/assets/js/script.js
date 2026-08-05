/*====================================================
Classic Car Experience
script.js
====================================================*/


/*====================================================
MENÚ RESPONSIVE
====================================================*/

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/*====================================================
NAVBAR SCROLL
====================================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("active");

    }else{

        header.classList.remove("active");

    }

});


/*====================================================
BOTÓN VOLVER ARRIBA
====================================================*/

const scrollButton = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        scrollButton.style.display = "flex";

    }else{

        scrollButton.style.display = "none";

    }

});


scrollButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*====================================================
CONTADOR REGRESIVO
====================================================*/

/*

Fecha del evento

14 Noviembre 2026
10:00 AM

*/

const eventDate = new Date("Nov 14, 2026 10:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const difference = eventDate - now;

    if(difference <= 0){

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;

    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(

        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)

    );

    const minutes = Math.floor(

        (difference % (1000 * 60 * 60))
        / (1000 * 60)

    );

    const seconds = Math.floor(

        (difference % (1000 * 60))
        / 1000

    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}

updateCountdown();

setInterval(updateCountdown,1000);


/*====================================================
CONTADORES ANIMADOS
====================================================*/

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function animateCounters(){

    if(counterStarted) return;

    const statsSection = document.querySelector(".stats");

    const position = statsSection.getBoundingClientRect().top;

    if(position < window.innerHeight - 150){

        counterStarted = true;

        counters.forEach(counter=>{

            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = target / 120;

            const timer = setInterval(()=>{

                current += increment;

                if(current >= target){

                    counter.innerHTML = target.toLocaleString();

                    clearInterval(timer);

                }else{

                    counter.innerHTML = Math.floor(current).toLocaleString();

                }

            },15);

        });

    }

}

window.addEventListener("scroll",animateCounters);


/*====================================================
FAQ
====================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const button = item.querySelector(".faq-question");

    button.addEventListener("click",()=>{

        faqItems.forEach(faq=>{

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});


/*====================================================
ANIMACIÓN AL HACER SCROLL
====================================================*/

const animatedElements = document.querySelectorAll(

    ".feature-card, .car-card, .testimonial, .count-card"

);

animatedElements.forEach(element=>{

    element.classList.add("fade-up");

});

function revealElements(){

    animatedElements.forEach(element=>{

        const top = element.getBoundingClientRect().top;

        if(top < window.innerHeight - 80){

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll",revealElements);

revealElements();


/*====================================================
FORMULARIO
====================================================*/

const registerForm = document.getElementById("registerForm");

const message = document.getElementById("message");

registerForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = document
                    .getElementById("name")
                    .value
                    .trim();

    const email = document
                    .getElementById("email")
                    .value
                    .trim();

    const emailRegex =

    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name.length < 5){

        message.style.color="#E74C3C";

        message.innerHTML=

        "Ingrese su nombre completo.";

        return;

    }

    if(!emailRegex.test(email)){

        message.style.color="#E74C3C";

        message.innerHTML=

        "Ingrese un correo electrónico válido.";

        return;

    }

    message.style.color="#28C76F";

    message.innerHTML=

    "✔ Registro realizado correctamente. Nos pondremos en contacto contigo.";

    registerForm.reset();

});


/*====================================================
EFECTO PARALLAX HERO
====================================================*/

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("mousemove",(event)=>{

    const x =

    (window.innerWidth / 2 - event.pageX) / 70;

    const y =

    (window.innerHeight / 2 - event.pageY) / 70;

    heroImage.style.transform =

    `translate(${x}px,${y}px)`;

});


/*====================================================
SCROLL SUAVE
====================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target =

        document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*====================================================
PRELOAD
====================================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


/*====================================================
CONSOLA
====================================================*/

console.log(

"Classic Car Experience 2026"

);

console.log(

"Landing Page iniciada correctamente."

);