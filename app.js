const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const wordsScreen = document.getElementById("words-screen");
const rewardScreen = document.getElementById("reward-screen");

const fareedVideo = document.getElementById("fareedVideo");
const fareedReward = document.getElementById("fareedReward");
const clapAudio = document.getElementById("clapAudio");
const starsEl = document.getElementById("stars");

let currentAudio = null;

// تشغيل فيديو المقدمة مع الصوت
function playIntro() {
  fareedVideo.play().catch(()=>{});
  currentAudio = new Audio("https://raw.githubusercontent.com/rubyahmadgh-creator/free/main/Aasercel.mp3");
  currentAudio.addEventListener("ended", () => {
    fareedVideo.pause();
    fareedVideo.currentTime = 0;
  });
  currentAudio.play().catch(()=>{});
}

// بدء اللعبة
startBtn.addEventListener("click", () => {
  startScreen.hidden = true;
  wordsScreen.hidden = false;
  playIntro();
});

// الكلمات
const words = document.querySelectorAll(".word");
let correctCount = 0;
words.forEach(word => {
  word.addEventListener("click", () => {
    const text = word.textContent;
    if (text.includes("ا") || text.includes("ى")) {
      if (!word.classList.contains("correct")) {
        word.classList.add("correct");
        correctCount++;
      }
      if (correctCount === 3) { // الكلمات الصحيحة: نار، بارد، مستشفى
        setTimeout(showReward, 1000);
      }
    } else {
      word.style.transform = "scale(0.9)";
      setTimeout(()=> word.style.transform = "scale(1)", 200);
    }
  });
});

// شاشة التحفيز
function showReward() {
  wordsScreen.hidden = true;
  rewardScreen.hidden = false;
  fareedReward.play().catch(()=>{});
  clapAudio.play().catch(()=>{});
  for (let i=0; i<30; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random()*100 + "%";
    star.style.top = "-20px";
    starsEl.appendChild(star);
    setTimeout(()=> star.remove(), 3000);
  }
}
