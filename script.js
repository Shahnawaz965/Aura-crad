/*=========================================
        AuraCards v2.0
=========================================*/


//==========================================
// DOM ELEMENTS
//==========================================

const flashCard = document.getElementById("flashCard");

const question = document.getElementById("question");

const answer = document.getElementById("answer");

const explanation = document.getElementById("explanation");

const category = document.getElementById("cardCategory");

const progress = document.getElementById("progress");

const progressFill = document.getElementById("progressFill");

const countdown = document.getElementById("countdown");

const categorySelect = document.getElementById("categorySelect");

const flipBtn = document.getElementById("flipBtn");

const backFlipBtn = document.getElementById("backFlipBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

const shuffleBtn = document.getElementById("shuffleBtn");

const shareBtn = document.getElementById("shareBtn");

const speakBtn = document.getElementById("speakBtn");

const favoriteBtn = document.getElementById("cardFavoriteBtn");

const themeBtn = document.getElementById("themeBtn");

const body = document.body;


//==========================================
// VARIABLES
//==========================================

let flashcards = [];

let currentIndex = 0;

let isFlipped = false;

let refreshTime = 1800;

let darkMode = true;

let favorites = JSON.parse(

localStorage.getItem("favorites")

) || [];


//==========================================
// API
//==========================================

const API_BASE =

"https://opentdb.com/api.php?amount=20";


//==========================================
// CATEGORY THEMES
//==========================================

const themes = {

"General Knowledge":[
"#2563EB",
"#7C3AED"
],

"Science & Nature":[
"#10B981",
"#059669"
],

"Computers":[
"#0F172A",
"#2563EB"
],

"Mathematics":[
"#9333EA",
"#6366F1"
],

"History":[
"#92400E",
"#F59E0B"
],

"Geography":[
"#0891B2",
"#0EA5E9"
],

"Sports":[
"#DC2626",
"#F97316"
],

"Animals":[
"#16A34A",
"#65A30D"
]

};


//==========================================
// DECODE HTML
//==========================================

function decode(text){

const txt = document.createElement("textarea");

txt.innerHTML = text;

return txt.value;

}


//==========================================
// CHANGE THEME
//==========================================

function applyTheme(name){

const colors =

themes[name] ||

themes["General Knowledge"];

document.documentElement.style.setProperty(

"--blue",

colors[0]

);

document.documentElement.style.setProperty(

"--purple",

colors[1]

);

}


//==========================================
// DISPLAY CARD
//==========================================

function showCard(){

if(flashcards.length===0)return;

const card =

flashcards[currentIndex];

question.textContent =

card.question;

answer.textContent =

card.answer;

category.textContent =

card.category;

explanation.textContent =

card.explanation;

progress.textContent =

`${currentIndex+1} / ${flashcards.length}`;

progressFill.style.width =

`${((currentIndex+1)/flashcards.length)*100}%`;

applyTheme(card.category);

updateFavorite();

}


//==========================================
// LOAD FLASHCARDS
//==========================================

async function loadFlashcards(){

try{

let url = API_BASE;

if(categorySelect.value){

url +=

`&category=${categorySelect.value}`;

}

const response =

await fetch(url);

const data =

await response.json();

flashcards =

data.results.map(item=>({

question:

decode(item.question),

answer:

decode(item.correct_answer),

category:

decode(item.category),

explanation:

"Read the question carefully, recall the answer yourself, then flip the card to strengthen your memory."

}));

flashcards.sort(

()=>Math.random()-0.5

);

currentIndex = 0;

showCard();

}

catch(error){

question.textContent =

"Unable to load flashcards.";

answer.textContent =

"Please check your internet connection.";

console.error(error);

}

}


//==========================================
// CATEGORY CHANGE
//==========================================

categorySelect.addEventListener(

"change",

loadFlashcards

);


//==========================================
// INITIAL LOAD
//==========================================

loadFlashcards();
/*=========================================
        FLIP CARD
=========================================*/

function flipCard(){

    flashCard.classList.toggle("flip");

    isFlipped = !isFlipped;

}

flipBtn.addEventListener("click",flipCard);

backFlipBtn.addEventListener("click",flipCard);



/*=========================================
        RESET CARD
=========================================*/

function resetCard(){

    flashCard.classList.remove("flip");

    isFlipped=false;

}



/*=========================================
        NEXT CARD
=========================================*/

nextBtn.addEventListener("click",()=>{

    if(flashcards.length===0) return;

    currentIndex++;

    if(currentIndex>=flashcards.length){

        currentIndex=0;

    }

    resetCard();

    showCard();

});



/*=========================================
        PREVIOUS CARD
=========================================*/

prevBtn.addEventListener("click",()=>{

    if(flashcards.length===0) return;

    currentIndex--;

    if(currentIndex<0){

        currentIndex=flashcards.length-1;

    }

    resetCard();

    showCard();

});



/*=========================================
        SHUFFLE
=========================================*/

shuffleBtn.addEventListener("click",()=>{

    flashcards.sort(()=>Math.random()-0.5);

    currentIndex=0;

    resetCard();

    showCard();

});



/*=========================================
        FAVORITES
=========================================*/

function updateFavorite(){

    if(flashcards.length===0) return;

    const current=flashcards[currentIndex];

    const exists=favorites.some(card=>

        card.question===current.question

    );

    if(exists){

        favoriteBtn.innerHTML=

        '<i class="fa-solid fa-heart"></i>';

        favoriteBtn.style.color="#ff4d6d";

    }

    else{

        favoriteBtn.innerHTML=

        '<i class="fa-regular fa-heart"></i>';

        favoriteBtn.style.color="#ffffff";

    }

}



favoriteBtn.addEventListener("click",()=>{

    if(flashcards.length===0) return;

    const current=flashcards[currentIndex];

    const index=favorites.findIndex(card=>

        card.question===current.question

    );

    if(index===-1){

        favorites.push(current);

    }

    else{

        favorites.splice(index,1);

    }

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

    updateFavorite();

});



/*=========================================
        PROGRESS BAR
=========================================*/

function updateProgress(){

    progress.textContent=

    `${currentIndex+1} / ${flashcards.length}`;

    progressFill.style.width=

    `${((currentIndex+1)/flashcards.length)*100}%`;

}



/*=========================================
        ANIMATE CARD
=========================================*/

function animateCard(){

    flashCard.animate(

    [

        {

            transform:"scale(.96)",

            opacity:.7

        },

        {

            transform:"scale(1)",

            opacity:1

        }

    ],

    {

        duration:250,

        easing:"ease"

    });

}



/*=========================================
        UPDATE SHOWCARD
=========================================*/

// Replace the LAST PART of your
// showCard() function with:

updateProgress();

updateFavorite();

animateCard();
/*=========================================
        DARK MODE
=========================================*/

themeBtn.addEventListener("click",()=>{

    darkMode=!darkMode;

    body.classList.toggle("light");

    localStorage.setItem(

        "theme",

        darkMode?"dark":"light"

    );

});

const savedTheme=

localStorage.getItem("theme");

if(savedTheme==="light"){

    darkMode=false;

    body.classList.add("light");

}



/*=========================================
        TEXT TO SPEECH
=========================================*/

function speakCard(){

    if(flashcards.length===0) return;

    speechSynthesis.cancel();

    const speech=

    new SpeechSynthesisUtterance(

        isFlipped

        ? answer.textContent

        : question.textContent

    );

    speech.lang="en-US";

    speech.rate=.95;

    speech.pitch=1;

    speech.volume=1;

    speechSynthesis.speak(speech);

}

speakBtn.addEventListener(

"click",

speakCard

);



/*=========================================
        SHARE CARD
=========================================*/

shareBtn.addEventListener(

"click",

async()=>{

const current=

flashcards[currentIndex];

const text=

`${current.question}

Answer:
${current.answer}`;

if(navigator.share){

await navigator.share({

title:"AuraCards",

text:text

});

}

else{

await navigator.clipboard.writeText(text);

alert(

"Flashcard copied to clipboard."

);

}

});



/*=========================================
        COUNTDOWN TIMER
=========================================*/

function startTimer(){

setInterval(()=>{

refreshTime--;

if(refreshTime<0){

refreshTime=1800;

loadFlashcards();

}

const min=

String(

Math.floor(refreshTime/60)

).padStart(2,"0");

const sec=

String(

refreshTime%60

).padStart(2,"0");

countdown.textContent=

`${min}:${sec}`;

},1000);

}

startTimer();



/*=========================================
        SWIPE SUPPORT
=========================================*/

let startX=0;

flashCard.addEventListener(

"touchstart",

e=>{

startX=

e.changedTouches[0].screenX;

}

);

flashCard.addEventListener(

"touchend",

e=>{

const endX=

e.changedTouches[0].screenX;

const diff=

startX-endX;

if(diff>70){

nextBtn.click();

}

if(diff<-70){

prevBtn.click();

}

}

);



/*=========================================
        KEYBOARD SUPPORT
=========================================*/

document.addEventListener(

"keydown",

e=>{

switch(e.key){

case "ArrowRight":

nextBtn.click();

break;

case "ArrowLeft":

prevBtn.click();

break;

case " ":

e.preventDefault();

flipCard();

break;

}

});



/*=========================================
        AUTO SAVE
=========================================*/

function saveState(){

localStorage.setItem(

"currentCard",

currentIndex

);

}

function restoreState(){

const saved=

localStorage.getItem(

"currentCard"

);

if(saved){

currentIndex=

Number(saved);

}

}

nextBtn.addEventListener(

"click",

saveState

);

prevBtn.addEventListener(

"click",

saveState

);

restoreState();



/*=========================================
        LOADING EFFECT
=========================================*/

function loading(state){

if(state){

flashCard.style.opacity=".5";

flashCard.style.pointerEvents="none";

}

else{

flashCard.style.opacity="1";

flashCard.style.pointerEvents="auto";

}

}



/*=========================================
        ONLINE / OFFLINE
=========================================*/

window.addEventListener(

"offline",

()=>{

alert(

"You are offline."

);

}

);

window.addEventListener(

"online",

()=>{

loadFlashcards();

}

);



/*=========================================
        APP START
=========================================*/

window.addEventListener(

"load",

()=>{

loading(false);

showCard();

});
/*=========================================
        RIPPLE EFFECT
=========================================*/

document.querySelectorAll(

".control-btn,.icon-btn,.floating-btn,.flip-btn"

).forEach(btn=>{

btn.addEventListener("click",e=>{

const ripple=

document.createElement("span");

ripple.className="ripple";

ripple.style.left=

`${e.offsetX}px`;

ripple.style.top=

`${e.offsetY}px`;

btn.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});



/*=========================================
      BUTTON HOVER SOUND
=========================================*/

function vibrate(){

if(navigator.vibrate){

navigator.vibrate(20);

}

}

document.querySelectorAll("button")

.forEach(btn=>{

btn.addEventListener(

"click",

vibrate

);

});



/*=========================================
      AUTO CHANGE THEME
=========================================*/

function autoTheme(){

const current=

flashcards[currentIndex];

applyTheme(

current.category

);

}

nextBtn.addEventListener(

"click",

autoTheme

);

prevBtn.addEventListener(

"click",

autoTheme

);

shuffleBtn.addEventListener(

"click",

autoTheme

);



/*=========================================
      PAGE VISIBILITY
=========================================*/

document.addEventListener(

"visibilitychange",

()=>{

if(document.hidden){

speechSynthesis.cancel();

}

}

);



/*=========================================
      PRELOAD NEXT CARD
=========================================*/

function preload(){

const next=

flashcards[currentIndex+1];

if(next){

console.log(

"Next:",

next.question

);

}

}

nextBtn.addEventListener(

"click",

preload

);



/*=========================================
      CARD SHADOW EFFECT
=========================================*/

flashCard.addEventListener(

"mousemove",

e=>{

const rect=

flashCard.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

flashCard.style.boxShadow=

`${(x-180)/10}px ${(y-220)/10}px 40px rgba(0,0,0,.35)`;

}

);

flashCard.addEventListener(

"mouseleave",

()=>{

flashCard.style.boxShadow="";

}

);



/*=========================================
      RANDOM TIP
=========================================*/

const tips=[

"Practice daily 📚",

"Think before flipping 💡",

"Revision improves memory 🧠",

"Small steps every day 🚀",

"Stay curious 🌍"

];

function randomTip(){

const footer=

document.querySelector("footer");

if(!footer)return;

footer.innerHTML=

tips[Math.floor(

Math.random()*tips.length

)];

}

setInterval(

randomTip,

15000

);



/*=========================================
      CONNECTION CHECK
=========================================*/

async function connection(){

if(!navigator.onLine){

console.log(

"Offline"

);

}

}

setInterval(

connection,

5000

);



/*=========================================
      RESET TIMER
=========================================*/

function resetTimer(){

refreshTime=1800;

}

categorySelect.addEventListener(

"change",

resetTimer

);



/*=========================================
      PREVENT DOUBLE CLICK
=========================================*/

let busy=false;

function lock(){

busy=true;

setTimeout(()=>{

busy=false;

},250);

}

[nextBtn,prevBtn,flipBtn]

.forEach(btn=>{

btn.addEventListener(

"click",

()=>{

if(busy)return;

lock();

}

);

});



/*=========================================
      END OF APP
=========================================*/

console.log(

"%c AuraCards v2.0 Ready",

"color:#60A5FA;font-size:18px;font-weight:bold;"

);