// Floating icons
function createFloatingIcon() {
  const icon = document.createElement("div");
  icon.classList.add("floating");
  const isCat = Math.random() > 0.5;
  if (isCat) {
    const img = document.createElement("img");
    img.src = "cat.gif";
    img.alt = "cute cat";
    icon.appendChild(img);
  } else {
    icon.textContent = "💖";
    icon.style.fontSize = 1 + Math.random() * 2 + "rem";
  }
  icon.style.left = Math.random() * 100 + "vw";
  icon.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.body.appendChild(icon);
  icon.addEventListener("animationend", () => icon.remove());
}
setInterval(createFloatingIcon, 400);
for (let i = 0; i < 20; i++) createFloatingIcon();

// Screen variables
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const finalScreen = document.getElementById("final-screen");
const introScreen = document.getElementById("intro-screen");
const reasonsScreen = document.getElementById("reasons-screen");
const loveIntro = document.getElementById("love-intro");
const loveLetterScreen = document.getElementById("love-letter-screen");
const questionScreen = document.getElementById("question-screen");
const yesScreen = document.getElementById("yes-screen");
const noScreen = document.getElementById("no-screen");
const quizBox = document.getElementById("quizBox");

const startBtn = document.querySelector(".start-btn");

// Quiz Logic
const answers = ["Your eyes", "Your smile", "Your face", "Your personality", "You"];
let remaining = [...answers];

function renderQuiz() {
  quizBox.innerHTML = `<h1>What is my favorite thing about you?</h1>`;
  remaining.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.addEventListener("click", () => handleAnswer(answer));
    quizBox.appendChild(btn);
  });
}

function handleAnswer(answer) {
  if (answer === "You") {
    quizScreen.classList.add("hidden");
    setTimeout(() => finalScreen.classList.remove("hidden"), 500);
  } else {
    quizBox.innerHTML = `<h3>Yes but not quite... 💕</h3>`;
    remaining = remaining.filter(a => a !== answer);
    setTimeout(renderQuiz, 1000);
  }
}

startBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  setTimeout(() => {
    quizScreen.classList.remove("hidden");
    renderQuiz();
  }, 600);
});

// Final -> Intro
document.getElementById("toIntro").addEventListener("click", () => {
  finalScreen.classList.add("hidden");
  setTimeout(() => introScreen.classList.remove("hidden"), 500);
});

// Intro -> Reasons
document.getElementById("toReasons").addEventListener("click", () => {
  introScreen.classList.add("hidden");
  setTimeout(() => {
    reasonsScreen.classList.remove("hidden");
    showReason();
  }, 500);
});

// Reasons
const reasons = [
  { text: "REASON 1: I AM LOYAL ❤️ I would never cheat on you!", img: "loyal.png" },
  { text: "REASON 2: I WILL TEXT YOU EVERYDAY 💬 and listen to your beautiful voice yapping.", img: "texting.jpg" },
  { text: "REASON 3: I WILL SPOIL YOU BBG 💕 <3", img: "spoil.png" },
  { text: "REASON 4: I WILL SLEEP ON CALL 😴", img: "sleep.jpg" },
  { text: "REASON 5: I WILL ALWAYS LOVE YOU UNCONDITIONALLY 💖", img: "love.jpg" }
];

let currentReason = 0;
const reasonText = document.getElementById("reasonText");
const reasonImg = document.getElementById("reasonImg");
const nextReasonBtn = document.getElementById("nextReasonBtn");

function showReason() {
  const r = reasons[currentReason];
  reasonText.textContent = r.text;
  reasonImg.src = r.img;
}

nextReasonBtn.addEventListener("click", () => {
  currentReason++;
  if (currentReason < reasons.length) {
    showReason();
  } else {
    reasonsScreen.classList.add("hidden");
    setTimeout(() => loveIntro.classList.remove("hidden"), 500);
  }
});

// Love intro -> letter
document.getElementById("toLoveLetter").addEventListener("click", () => {
  loveIntro.classList.add("hidden");
  setTimeout(() => loveLetterScreen.classList.remove("hidden"), 500);
});

// Typewriter effect
const startReading = document.getElementById("startReading");
const loveText = document.getElementById("loveText");
const nextToFinal = document.getElementById("nextToFinal");

const yourLetter = `Θυμάσαι που μου είπες ότι ήθελες έκθεση ποσο σε αγαπάω here it is: Σε αγαπώ για την καλοσυνη σου, Σ'αγαπώ για την αποφασιστικοτητα σου, Σ'αγαπώ επειδη είσαι αστεια, Σ'αγαπώ επειδη ενώ δεν μπορουσα να αγαπησω τον εαυτό μου ηρθες εσυ και αγαπησες αυτο που μισουσα με έκανες να σκέφτομαι τα πραγματα με άλλο ματι, μου έδωσες γνώση που αλλιώς δεν θα μάθαινα ποτε . Σ'αγαπώ πιο πολυ απο ότι μπορείς να φανταστείς, δεν περναει λεπτό χωρίς να σε σκέφτομαι, εχω όνειρα με εσένα κάνω daydream και βλέπω εσένα. Αν κ δεν είχα όσες σχέσεις όσο εσυ οπότε δεν γνωρίζω τι είναι η πραγματικη αγάπη και κανείς βασικά δεν ξέρει αλλά ξέρω αυτό που νιώθω για σένα είναι παραπανω αν όχι πραγματική αγαπη, αγάπη without conditions, αγάπη που δεν αντέχω χωρίς εσενα, αγάπη που μόνο που σε βλεπω, σε ακουω, που μου γράφεις χαίρομαι σαν μικρό παιδι, νιώθω ζέστη στην καρδιά μου μια ασφαλεια που εχω να νιώσει από όταν ήμουν μικρός (Δεν είμαι μικρουλης τώρα XD). Είσαι η πρώτη που με κάνει να νιώθω έτσι, ένα αίσθημα που δεν περιγράφεται με λόγια όταν σε ακουω, μιλάς, σε βλεπω, γράφεις οτιδήποτε και να κάνεις.
Όταν ήμουν μικρός νόμιζα ότι το πιο όμορφο πράγμα που υπάρχει είναι το ηλιοβασίλεμα αλλά μετά είδα εσένα και συνειδητοποιείσα ότι ήμουνα λαθος. Ότι το πιο όμορφο που έχω δει,είχα δει και θα δω είσαι εσύ. Τα μάτια σου, το χαμόγελο σου, η φωνή σου, το πρόσωπο σου, το σώμα σου, η καρδιά σου, η προσωπικότητα σου. Πρέπει να ξέρεις επίσης ότι άμα υπάρχουν φορές που νιώθεις άσχημη θα είμαι εκεί να σου λέω ποση ομορφη είσαι μέχρι να βαρεθείς να το κάνεις αμα νιώθεις χαζη θα σου λέω ποσο έξυπνη είσαι, όταν νομίζεις ότι είσαι πολυ γκρινιάρα ή κακή ή θα είμαι εκεί να σου πω ότι είσαι τέλεια οπως εισαι. Ίσως να μην είσαι τέλεια για τον κοσμο αλλά στα μάτια μου για μένα εισαι. Γιατί εγώ δεν θέλω το τέλειο ρομποτ. Θέλω εσένα. Θέλω να ξέρεις ότι δεν ζηλεύω επειδη δεν σε εμπιστευομαι αλλά επειδη είσαι δικιά μου ο τροπος που με κάνεις να νιώθω, που με αγαπάς είναι κάτι που δεν θέλω να μοιραστώ, είσαι my safe place, το σπίτι της καρδιάς μου και καποια πραγματα ειναι πολυ πολυτιμα για να μοιράζονται με άλλους αυτό είσαι εσυ για μενα. Υπάρχουν και δυστυχώς θα υπαρχουν φορές που θα κάνω overthink η δεν σου συμπεριφερομαι σωστά αλλά εκτιμώ τα παντα που κάνεις για μενα και θα προσπαθω να γίνομαι καλυτερος για σένα day by day επειδή είσαι η μοναδική που θελω Νεφέλη. Σ'αγαπώ ❤`;

function typeWriter(text, element, speed = 50) {
  let i = 0;
  element.textContent = "";
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      nextToFinal.classList.remove("hidden");
    }
  }
  type();
}

startReading.addEventListener("click", () => {
  startReading.classList.add("hidden");
  loveText.classList.remove("hidden");
  typeWriter(yourLetter, loveText, 10);
});

nextToFinal.addEventListener("click", () => {
  loveLetterScreen.classList.add("hidden");
  setTimeout(() => questionScreen.classList.remove("hidden"), 500);
});

// Final question
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

yesBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  setTimeout(() => yesScreen.classList.remove("hidden"), 500);
  startFireworks();
});

noBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  setTimeout(() => noScreen.classList.remove("hidden"), 500);
});

// Simple Fireworks animation
function startFireworks() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const particles = [];

  function random(min, max) { return Math.random() * (max - min) + min; }

  function createFirework(x, y) {
    for (let i = 0; i < 50; i++) {
      particles.push({
        x, y,
        speedX: random(-3, 3),
        speedY: random(-3, 3),
        alpha: 1,
        size: random(2, 4)
      });
    }
  }

  setInterval(() => createFirework(random(100, canvas.width - 100), random(100, canvas.height / 2)), 700);

  function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha -= 0.01;
      ctx.fillStyle = `rgba(255, ${random(100,255)}, ${random(150,255)}, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      if (p.alpha <= 0) particles.splice(i, 1);
    });
    requestAnimationFrame(animate);
  }
  animate();
}
