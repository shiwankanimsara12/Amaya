const $ = (id) => document.getElementById(id);
const character = $("character");
const dialogue = $("dialogue");
const subDialogue = $("subDialogue");
const speechBubble = $("speechBubble");
const voiceText = $("voiceText");
const toast = $("toast");

const lines = [
  ["Heyyy! 🥺💗", "Are you looking at me?"],
  ["I missed youuu! 💕", "Come a little closer!"],
  ["Hehe… you're here! 🌸", "That makes me happy."],
  ["Give me a hug! 🥹", "I saved one just for you."],
  ["Don't forget to smile!", "Your smile is my favourite."],
  ["You're my favourite person! ♡", "I made this little world for you."]
];
let toastTimer, speechTimer, musicOn = false, audioCtx = null, secretClicks = 0;

function sayLine(main, sub = "I'm happy you're here ♡", speak = false) {
  dialogue.textContent = main;
  subDialogue.textContent = sub;
  voiceText.textContent = main;
  if (speak) speakText(main.replace(/[💗💕🥺🌸♡✨]/g, ""));
}
function randomLine(speak = false) {
  const item = lines[Math.floor(Math.random() * lines.length)];
  sayLine(item[0], item[1], speak);
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function setMood(mood) {
  character.classList.remove("blush", "sleepy", "talking");
  if (mood === "blush") character.classList.add("blush");
  if (mood === "sleepy") character.classList.add("sleepy");
  const messages = {
    happy: ["Yayyy! 😊💗", "You made me smile!"],
    blush: ["E-eh? 🥰", "Don't look at me like that…"],
    surprised: ["Waaah! 😮", "You surprised me!"],
    sad: ["A little hug, please? 🥺", "I'll feel better with you."],
    angry: ["Hmph! 😤", "I'm only pretending to be grumpy."],
    sleepy: ["Mmm… zzz 😴", "Stay here until I fall asleep."]
  };
  const m = messages[mood] || messages.happy;
  sayLine(m[0], m[1]);
  if (mood === "blush") popHearts(4);
  showToast("Amaya is feeling " + mood + " ♡");
}
function blink() {
  if (document.hidden) return;
  character.classList.add("blink");
  setTimeout(() => character.classList.remove("blink"), 130);
  // Occasionally a tiny double blink
  if (Math.random() < .16) setTimeout(() => {
    character.classList.add("blink");
    setTimeout(() => character.classList.remove("blink"), 120);
  }, 260);
}
function scheduleBlink() {
  setTimeout(() => { blink(); scheduleBlink(); }, 2300 + Math.random() * 3600);
}
function popHearts(count = 7) {
  const rect = character.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["💗", "💕", "♡", "✨"][Math.floor(Math.random() * 4)];
    heart.style.left = (rect.left + rect.width * (.28 + Math.random() * .45)) + "px";
    heart.style.top = (rect.top + rect.height * (.25 + Math.random() * .4)) + "px";
    heart.style.animationDelay = (Math.random() * .35) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2300);
  }
}
function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Speech isn't supported in this browser — try Chrome 💗");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = .91;
  utterance.pitch = 1.22;
  utterance.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => /en-IN|en-GB|en-US/i.test(v.lang));
  if (preferred) utterance.voice = preferred;
  utterance.onstart = () => {
    character.classList.add("talking");
    clearInterval(speechTimer);
    speechTimer = setInterval(() => blink(), 2400);
  };
  utterance.onend = utterance.onerror = () => {
    character.classList.remove("talking");
    clearInterval(speechTimer);
  };
  window.speechSynthesis.speak(utterance);
}
function talk() {
  const item = lines[Math.floor(Math.random() * lines.length)];
  sayLine(item[0], item[1], true);
}
function toggleMusic() {
  // A tiny original ambient chime loop generated locally; no external audio file.
  if (musicOn) {
    if (audioCtx) audioCtx.suspend();
    musicOn = false;
    $("musicBtn").innerHTML = "♫ <span>Music Off</span>";
    showToast("Music turned off ♡");
    return;
  }
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) { showToast("Audio is not supported on this browser."); return; }
  audioCtx = audioCtx || new AudioContext();
  audioCtx.resume();
  musicOn = true;
  $("musicBtn").innerHTML = "♫ <span>Music On</span>";
  // Soft two-note ambience; it only starts after the user's tap.
  const playNote = (freq, start, duration, volume) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine"; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + .08);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(start); osc.stop(start + duration);
  };
  const loop = () => {
    if (!musicOn) return;
    const now = audioCtx.currentTime;
    playNote(523.25, now, 1.8, .025);
    playNote(659.25, now + .65, 1.6, .018);
    playNote(783.99, now + 1.3, 1.8, .014);
    setTimeout(loop, 3200);
  };
  loop();
}
$("talkBtn").addEventListener("click", talk);
$("micBtn").addEventListener("click", talk);
$("surpriseBtn").addEventListener("click", () => {
  const surprises = [
    ["Surprise! A pocket full of love! 🎁", "You deserve all the little happy things."],
    ["A tiny reminder… you're precious. 💗", "Never forget how loved you are."],
    ["Virtual flower delivery! 🌷🌸", "Freshly picked from my heart."]
  ];
  const s = surprises[Math.floor(Math.random() * surprises.length)];
  sayLine(s[0], s[1]); popHearts(12); showToast("A little surprise for you!");
});
$("hugBtn").addEventListener("click", () => {
  character.classList.remove("hugging"); void character.offsetWidth;
  character.classList.add("hugging", "blush");
  sayLine("Big huuug! 🥹💗", "Sending you the warmest cuddle.");
  popHearts(12); showToast("A warm virtual hug sent!");
  setTimeout(() => character.classList.remove("hugging"), 1300);
});
$("heartBtn").addEventListener("click", () => {
  setMood("blush"); popHearts(16); showToast("Love received! 💗");
});
character.addEventListener("click", () => {
  setMood("happy"); popHearts(5);
});
character.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); character.click(); }
});
document.querySelectorAll("[data-mood]").forEach(btn => btn.addEventListener("click", () => setMood(btn.dataset.mood)));
$("dayBtn").addEventListener("click", () => {
  document.body.classList.remove("night");
  $("dayBtn").classList.add("active"); $("nightBtn").classList.remove("active");
  showToast("A lovely sunny day! ☀️");
});
$("nightBtn").addEventListener("click", () => {
  document.body.classList.add("night");
  $("nightBtn").classList.add("active"); $("dayBtn").classList.remove("active");
  showToast("Good evening, little star 🌙");
});
$("musicBtn").addEventListener("click", toggleMusic);
$("secretBtn").addEventListener("click", () => {
  secretClicks++;
  if (secretClicks >= 3) {
    sayLine("You found my secret! 🤫💗", "My favourite place is wherever you are.");
    popHearts(20); $("secretHint").textContent = "Secret unlocked: infinite hugs for you ♡";
    showToast("✨ Secret mode unlocked!");
    secretClicks = 0;
  } else {
    $("secretHint").textContent = `Tap ${3-secretClicks} more time${3-secretClicks===1?"":"s"}…`;
    showToast("Psst… keep tapping ⭐");
  }
});
document.addEventListener("mousemove", e => {
  // A subtle eye-follow illusion: tiny character lean, not a facial identity change.
  if (window.innerWidth > 700) {
    const dx = (e.clientX / window.innerWidth - .5) * 2;
    character.style.setProperty("--look-x", (dx * 2) + "px");
  }
});
// Keep the eye overlay motion extremely subtle and avoid layout shifts.
setInterval(() => {
  if (!document.hidden && Math.random() < .45) {
    character.style.setProperty("--look-x", (Math.random() * 3 - 1.5) + "px");
    setTimeout(() => character.style.setProperty("--look-x", "0px"), 850);
  }
}, 2600);
const style = document.createElement("style");
style.textContent = ".character img{transform:translateX(var(--look-x,0px));transition:transform .5s ease}";
document.head.appendChild(style);

for (let i=0;i<34;i++) {
  const s = document.createElement("span");
  s.className = "sparkle"; s.textContent = ["✦","✧","♡","·"][Math.floor(Math.random()*4)];
  s.style.left = Math.random()*100+"%"; s.style.top = Math.random()*100+"%";
  s.style.animationDelay = Math.random()*4+"s"; s.style.fontSize = (9+Math.random()*14)+"px";
  $("sparkles").appendChild(s);
}
scheduleBlink();
setTimeout(() => randomLine(false), 2400);
