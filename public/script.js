
const message = "Today you turn 26 and I am reminded how lucky I am to call you my wife. You make my life brighter, happier, and more beautiful every single day.";
let i=0;

function typeWriter(){
if(i < message.length){
document.getElementById("typewriter").innerHTML += message.charAt(i);
i++;
setTimeout(typeWriter,40);
}
}

function enterApp(){
document.getElementById("intro").style.display="none";
document.getElementById("main").style.display="flex";

document.getElementById("music").play();

typeWriter();
startSlides();
}

function reveal(){
document.getElementById("secret").style.display="block";
}

function startSlides(){
let slides=document.querySelectorAll(".slide");
let index=0;

setInterval(()=>{
slides[index].classList.remove("active");
index=(index+1)%slides.length;
slides[index].classList.add("active");
},3000);
}

/* Falling hearts generator */

const heartsContainer=document.querySelector(".hearts");

for(let i=0;i<40;i++){
let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="❤";
heart.style.left=Math.random()*100+"%";
heart.style.animationDuration=(5+Math.random()*5)+"s";
heart.style.fontSize=(14+Math.random()*16)+"px";
heartsContainer.appendChild(heart);
}
