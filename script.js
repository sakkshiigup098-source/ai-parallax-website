/* ======================================
   AI PARALLAX WEBSITE
   script.js
====================================== */

// =============================
// Progress Bar
// =============================
window.addEventListener("scroll", () => {

    const winScroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (winScroll / height) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});

// =============================
// Header Effect
// =============================
window.addEventListener("scroll", () => {

    const header =
        document.querySelector("header");

    if (window.scrollY > 60) {

        header.style.background =
            "rgba(0,0,0,.85)";

        header.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.35)";

    }

    else {

        header.style.background =
            "rgba(0,0,0,.35)";

        header.style.boxShadow = "none";

    }

});

// =============================
// Hero Parallax
// =============================
window.addEventListener("scroll", () => {

    const hero =
        document.querySelector(".hero");

    hero.style.backgroundPositionY =
        window.pageYOffset * 0.5 + "px";

});

// =============================
// Scroll Reveal
// =============================
const observer =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

document
.querySelectorAll(".card,.timeline-box,.stat,.step")
.forEach(el=>{

observer.observe(el);

});

// =============================
// Counter Animation
// =============================
const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const target =
+counter.dataset.target;

let count = 0;

const update = ()=>{

const increment =
target/100;

if(count<target){

count += increment;

counter.innerText =
Math.ceil(count);

requestAnimationFrame(update);

}

else{

counter.innerText = target;

}

};

update();

});

// =============================
// Theme Toggle
// =============================
const theme =
document.getElementById("theme-toggle");

theme.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

theme.innerHTML="☀️";

}

else{

theme.innerHTML="<i class='fa-solid fa-moon'></i>";

}

});

// =============================
// Smooth Scroll
// =============================
document
.querySelectorAll("nav a")
.forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

document
.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});

// =============================
// Hero Animation
// =============================
window.addEventListener("load",()=>{

const hero =
document.querySelector(".hero-content");

hero.style.opacity="0";

hero.style.transform="translateY(60px)";

hero.style.transition="1.2s";

setTimeout(()=>{

hero.style.opacity="1";

hero.style.transform="translateY(0)";

},300);

});

// =============================
// Floating Cards
// =============================
document
.querySelectorAll(".card")
.forEach((card,index)=>{

card.style.animation =
`float 4s ease-in-out ${index*0.3}s infinite`;

});

// =============================
// Contact Form
// =============================
const form =
document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been sent.");

form.reset();

});

}

// =============================
// Console
// =============================
console.log("🚀 AI Parallax Website Loaded Successfully");