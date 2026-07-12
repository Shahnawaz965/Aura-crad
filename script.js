/*====================================================
        AuraCards v4.0
        Designed & Developed by
        Mohammad Shahnawaz Faiyaz
====================================================*/

/*==========================
        DOM ELEMENTS
==========================*/

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const explanationScreen = document.getElementById("explanationScreen");
const completeScreen = document.getElementById("completeScreen");

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const studyAgainBtn = document.getElementById("studyAgainBtn");
const homeBtn = document.getElementById("homeBtn");

const category = document.getElementById("category");
const difficulty = document.getElementById("difficulty");
const amount = document.getElementById("amount");
const thinkTime = document.getElementById("thinkTime");
const answerTime = document.getElementById("answerTime");

const question = document.getElementById("question");
const optionButtons = [
document.getElementById("option1"),
document.getElementById("option2"),
document.getElementById("option3"),
document.getElementById("option4")
];

const questionCount = document.getElementById("questionCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const xpText = document.getElementById("xpText");

const timer = document.getElementById("timer");
const ringProgress = document.getElementById("ringProgress");

const answerStatus = document.getElementById("answerStatus");
const correctAnswer = document.getElementById("correctAnswer");
const explanationText = document.getElementById("explanationText");
const factText = document.getElementById("factText");
const nextCountdown = document.getElementById("nextCountdown");

/*==========================
        VARIABLES
==========================*/

const API =
"https://opentdb.com/api.php";

let questions = [];

let currentQuestion = 0;

let score = 0;

let xp = 0;

let thinkTimer = null;

let answerTimer = null;

let sessionSeconds = 0;

let studyClock = null;

/*==========================
        HELPERS
==========================*/

function decode(text){

const txt = document.createElement("textarea");

txt.innerHTML = text;

return txt.value;

}

function shuffle(array){

for(let i=array.length-1;i>0;i--){

const j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

return array;

}

function showScreen(screen){

homeScreen.classList.remove("active");
quizScreen.classList.remove("active");
explanationScreen.classList.remove("active");
completeScreen.classList.remove("active");

screen.classList.add("active");

}

/*==========================
        START
==========================*/

startBtn.addEventListener("click",()=>{

score=0;
xp=0;
currentQuestion=0;

scoreText.textContent="⭐ Score : 0";
xpText.textContent="0";

loadQuestions();

});

studyAgainBtn.addEventListener("click",()=>{

location.reload();

});

homeBtn.addEventListener("click",()=>{

location.reload();

});

backBtn.addEventListener("click",()=>{

clearInterval(thinkTimer);
clearInterval(answerTimer);
clearInterval(studyClock);

showScreen(homeScreen);

});

/*==========================
        LOAD QUESTIONS
==========================*/

async function loadQuestions(){

showScreen(quizScreen);

question.textContent="Loading Questions...";

const url=

`${API}?amount=${amount.value}&category=${category.value}&difficulty=${difficulty.value}&type=multiple`;

try{

const response=await fetch(url);

const data=await response.json();

questions=data.results.map(item=>{

const options=[

decode(item.correct_answer),

...item.incorrect_answers.map(decode)

];

shuffle(options);

return{

question:decode(item.question),

correct:decode(item.correct_answer),

options:options,

explanation:

"This answer is correct because it matches the official quiz database.",

fact:

"Learning by answering questions improves long-term memory."

};

});

startStudyClock();

displayQuestion();

}catch(error){

question.textContent=

"Unable to load questions.";

console.error(error);

}

}

/*==========================
        DISPLAY QUESTION
==========================*/

function displayQuestion(){

const q=questions[currentQuestion];

question.textContent=q.question;

questionCount.textContent=

`Question ${currentQuestion+1} of ${questions.length}`;

optionButtons.forEach((button,index)=>{

button.textContent=q.options[index];

button.disabled=false;

button.classList.remove(

"correct",

"wrong"

);

button.onclick=()=>{

checkAnswer(button);

};

});

updateProgress();

startThinkingTimer();

}
/*====================================================
            THINKING TIMER
====================================================*/

function startThinkingTimer(){

clearInterval(thinkTimer);

let seconds=parseInt(thinkTime.value);

updateTimer(seconds);

const radius=75;
const circumference=2*Math.PI*radius;

ringProgress.style.strokeDasharray=circumference;

thinkTimer=setInterval(()=>{

seconds--;

updateTimer(seconds);

const progress=seconds/parseInt(thinkTime.value);

ringProgress.style.strokeDashoffset=
circumference-(progress*circumference);

if(progress>.5){

ringProgress.style.stroke="#22C55E";

}else if(progress>.2){

ringProgress.style.stroke="#F59E0B";

}else{

ringProgress.style.stroke="#EF4444";

}

if(seconds<=0){

clearInterval(thinkTimer);

showExplanation(false);

}

},1000);

}



/*====================================================
                TIMER
====================================================*/

function updateTimer(seconds){

const min=

String(Math.floor(seconds/60))

.padStart(2,"0");

const sec=

String(seconds%60)

.padStart(2,"0");

timer.textContent=

`${min}:${sec}`;

}



/*====================================================
            CHECK ANSWER
====================================================*/

function checkAnswer(button){

clearInterval(thinkTimer);

optionButtons.forEach(btn=>{

btn.disabled=true;

});

const q=questions[currentQuestion];

const selected=

button.textContent;

if(selected===q.correct){

button.classList.add("correct");

score++;

xp+=10;

scoreText.textContent=

`⭐ Score : ${score}`;

xpText.textContent=xp;

}else{

button.classList.add("wrong");

optionButtons.forEach(btn=>{

if(btn.textContent===q.correct){

btn.classList.add("correct");

}

});

}

setTimeout(()=>{

showExplanation(

selected===q.correct

);

},1800);

}



/*====================================================
        SHOW EXPLANATION
====================================================*/

function showExplanation(correct){

showScreen(explanationScreen);

const q=questions[currentQuestion];

if(correct){

answerStatus.textContent=

"✔ Correct!";

answerStatus.classList.remove("wrong");

}else{

answerStatus.textContent=

"✖ Incorrect";

answerStatus.classList.add("wrong");

}

correctAnswer.textContent=q.correct;

explanationText.textContent=

q.explanation;

factText.textContent=

q.fact;

startAnswerCountdown();

}



/*====================================================
        EXPLANATION TIMER
====================================================*/

function startAnswerCountdown(){

clearInterval(answerTimer);

let seconds=

parseInt(answerTime.value);

nextCountdown.textContent=

seconds;

answerTimer=setInterval(()=>{

seconds--;

nextCountdown.textContent=

seconds;

if(seconds<=0){

clearInterval(answerTimer);

nextQuestion();

}

},1000);

}



/*====================================================
            NEXT QUESTION
====================================================*/

function nextQuestion(){

currentQuestion++;

if(currentQuestion>=questions.length){

finishSession();

return;

}

showScreen(quizScreen);

displayQuestion();

}



/*====================================================
            PROGRESS
====================================================*/

function updateProgress(){

const percent=

((currentQuestion+1)/questions.length)*100;

progressFill.style.width=

percent+"%";

progressText.textContent=

Math.round(percent)+"%";

}



/*====================================================
        STUDY CLOCK
====================================================*/

function startStudyClock(){

clearInterval(studyClock);

sessionSeconds=0;

studyClock=setInterval(()=>{

sessionSeconds++;

},1000);

}
/*====================================================
            THEME SYSTEM
====================================================*/

const themeSelect = document.getElementById("theme");
const themeBtn = document.getElementById("themeBtn");

const themes = [
"Ocean Blue",
"Neon Purple",
"Dark",
"AMOLED",
"Light"
];

let currentTheme = 0;

function applyTheme(name){

const root = document.documentElement;

switch(name){

case "Ocean Blue":

root.style.setProperty("--primary","#3B82F6");
root.style.setProperty("--secondary","#06B6D4");
root.style.setProperty("--bg","#08111F");
root.style.setProperty("--text","#FFFFFF");

break;

case "Neon Purple":

root.style.setProperty("--primary","#8B5CF6");
root.style.setProperty("--secondary","#EC4899");
root.style.setProperty("--bg","#160B28");
root.style.setProperty("--text","#FFFFFF");

break;

case "Dark":

root.style.setProperty("--primary","#2563EB");
root.style.setProperty("--secondary","#6366F1");
root.style.setProperty("--bg","#111111");
root.style.setProperty("--text","#FFFFFF");

break;

case "AMOLED":

root.style.setProperty("--primary","#00E5FF");
root.style.setProperty("--secondary","#3B82F6");
root.style.setProperty("--bg","#000000");
root.style.setProperty("--text","#FFFFFF");

break;

case "Light":

root.style.setProperty("--primary","#2563EB");
root.style.setProperty("--secondary","#8B5CF6");
root.style.setProperty("--bg","#F8FAFC");
root.style.setProperty("--text","#111827");

break;

}

localStorage.setItem("AuraTheme",name);

}

themeSelect.addEventListener("change",()=>{

applyTheme(themeSelect.value);

});

themeBtn.addEventListener("click",()=>{

currentTheme++;

if(currentTheme>=themes.length){

currentTheme=0;

}

themeSelect.value=themes[currentTheme];

applyTheme(themes[currentTheme]);

});

const savedTheme=

localStorage.getItem("AuraTheme");

if(savedTheme){

themeSelect.value=savedTheme;

applyTheme(savedTheme);

}

/*====================================================
                FAVORITES
====================================================*/

const favoriteBtn=

document.getElementById("favoriteBtn");

let favorites=

JSON.parse(localStorage.getItem("AuraFavorites"))||[];

favoriteBtn.addEventListener("click",()=>{

const q=questions[currentQuestion];

const index=

favorites.findIndex(item=>item.question===q.question);

if(index===-1){

favorites.push(q);

favoriteBtn.innerHTML=

'<i class="fa-solid fa-heart"></i>';

}else{

favorites.splice(index,1);

favoriteBtn.innerHTML=

'<i class="fa-regular fa-heart"></i>';

}

localStorage.setItem(

"AuraFavorites",

JSON.stringify(favorites)

);

});

/*====================================================
            TEXT TO SPEECH
====================================================*/

const speakerBtn=

document.getElementById("speakerBtn");

speakerBtn.addEventListener("click",()=>{

speechSynthesis.cancel();

const speech=

new SpeechSynthesisUtterance();

speech.text=question.textContent;

speech.lang="en-US";

speech.rate=0.95;

speech.pitch=1;

speech.volume=1;

speechSynthesis.speak(speech);

});

/*====================================================
                SHARE
====================================================*/

if(navigator.share){

const shareButton=document.createElement("button");

shareButton.className="floating-btn";

shareButton.style.bottom="20px";

shareButton.style.right="20px";

shareButton.innerHTML=

'<i class="fa-solid fa-share-nodes"></i>';

document.body.appendChild(shareButton);

shareButton.onclick=async()=>{

try{

await navigator.share({

title:"AuraCards",

text:question.textContent

});

}catch(e){}

};

}

/*====================================================
            COMPLETE SESSION
====================================================*/

function finishSession(){

clearInterval(thinkTimer);

clearInterval(answerTimer);

clearInterval(studyClock);

showScreen(completeScreen);

document.getElementById("finalScore").textContent=

`${score}/${questions.length}`;

document.getElementById("finalAccuracy").textContent=

Math.round((score/questions.length)*100)+"%";

document.getElementById("finalXP").textContent=

xp;

const minutes=

Math.floor(sessionSeconds/60);

const seconds=

sessionSeconds%60;

document.getElementById("finalStudyTime").textContent=

`${minutes}m ${seconds}s`;

document.getElementById("reviewQueue").textContent=

questions.length-score;

document.getElementById("finalStreak").textContent=

"🔥 "+getStreak();

}

/*====================================================
            DAILY STREAK
====================================================*/

function getStreak(){

let streak=

parseInt(localStorage.getItem("AuraStreak"))||0;

const today=

new Date().toDateString();

const last=

localStorage.getItem("AuraLastDay");

if(last!==today){

streak++;

localStorage.setItem("AuraStreak",streak);

localStorage.setItem("AuraLastDay",today);

}

return streak;

}

/*====================================================
            STARTUP
====================================================*/

window.addEventListener("load",()=>{

console.clear();

console.log(

"%cAuraCards v4.0",

"font-size:20px;color:#3B82F6;font-weight:bold"

);

console.table({

Developer:"Mohammad Shahnawaz Faiyaz",

Version:"4.0"

});

});
/*====================================================
        PART 4 - UI ENHANCEMENTS
====================================================*/

// Ripple Effect
document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.className="ripple";

const rect=this.getBoundingClientRect();

ripple.style.left=(e.clientX-rect.left)+"px";

ripple.style.top=(e.clientY-rect.top)+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

// Small vibration

function vibrate(ms=40){

if(navigator.vibrate){

navigator.vibrate(ms);

}

}

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

vibrate();

});

});

// Floating particles

function createParticle(){

const particle=document.createElement("div");

particle.className="particle";

particle.style.left=Math.random()*100+"vw";

particle.style.animationDuration=(6+Math.random()*4)+"s";

document.body.appendChild(particle);

setTimeout(()=>{

particle.remove();

},10000);

}

setInterval(createParticle,700);

// Confetti

function celebrate(){

for(let i=0;i<80;i++){

const confetti=document.createElement("div");

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.background=`hsl(${Math.random()*360},90%,60%)`;

confetti.style.animationDuration=(2+Math.random()*2)+"s";

document.body.appendChild(confetti);

setTimeout(()=>{

confetti.remove();

},5000);

}

}

// Achievement popup

function showAchievement(text){

const popup=document.createElement("div");

popup.className="achievement";

popup.textContent=text;

document.body.appendChild(popup);

setTimeout(()=>{

popup.remove();

},3000);

}

// Celebrate when session ends

const oldFinishSession=finishSession;

finishSession=function(){

oldFinishSession();

celebrate();

showAchievement("🏆 Session Completed!");

};

// Startup

window.addEventListener("load",()=>{

console.log("AuraCards v4.0 Loaded");

console.log("Designed & Developed by Mohammad Shahnawaz Faiyaz");

});