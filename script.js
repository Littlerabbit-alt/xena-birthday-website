const memories = [
  { roman: "I", year: "2015", title: "We Are Bulletproof", text: "2015, Freshmen year, resting bitch-face (literally thought you hated me), Wattpad and the rest was history." },
  { roman: "II", year: "2016", title: "Epiphany", text: "2016, Sophomore year, there were 5 now, books, movies, exams, DRAMA, Formal Nights, more drama but most importantly, we were a family." },
  { roman: "III", year: "2017", title: "Butterfly", text: "2017, Junior year, then there were 2 and that's okay, 5 was a crowd anyways. Books, books and more books. And a sprinkle of boys😏, more books and fictional hot men. Can't forget Occupation Day, we were twinning." },
  { roman: "IV", year: "2018", title: "House of Cards", text: "2018, Yayyyy were Seniors! Couple of bumps along the way but what's a great friendship if you can't endure hardships together? We made it! Graduated High School! With a little sprinkle of boys, more books and a camp fire." },
  { roman: "V", year: "2019", title: "Begin", text: "2019, trying to navigate first year of college, at different institutions, we both made it out alive at the end of the year. Don't ever want to experience that ever again coz wtf!" },
  { roman: "VI", year: "2020", title: "Euphoria", text: "2020, Congratulations! You officially became an adult, the big 21🥳 I think the gap year suited us, but not the distance coz we needed to judge people together🤭 More books, more fictional men, we ditched the real ones coz men ain't shit." },
  { roman: "VII", year: "2021", title: "Amygdala", text: "2021, Last visit, different provinces, trying to maintain the friendship. We made it! One year apart. So I guess we still besties😁 books, movies and more books. Fictional men coz real men still ain't shit." },
  { roman: "VIII", year: "2022", title: "Pied Piper", text: "2022, still no visit coz we broke bitches. But we still besties so idgaf. I guess you found someone, i told you to tell him that my aunties would come see him at night if he acted funny. I had Rhysand to keep me entertained but I wished you well." },
  { roman: "IX", year: "2023", title: "Heartbeat", text: "2023, we survived 3 years and distance so we soulmates now. Books, books and more books. Fictional men still on top. Still no visit. I told you I was going to Tantan and Serena's home." },
  { roman: "X", year: "2024", title: "Airplane", text: "2024, it was raining buckets in Manila. So upset that I couldn't see you before I left. Homesick, you being one of the greatest support system in place. I believe you have some kind of super power seriously." },
  { roman: "XI", year: "2025", title: "Come Over", text: "2025 and DAMN! We been besties for 10 years now! That's crazy! rough year but I had the bestest friend ever so screw 2025! Pom is still dry AF, but at least it's a distance shorter now." }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function showStage(stageId) {
  $$(".stage").forEach(stage => stage.classList.remove("active"));
  $(stageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createBookCard(book, isFinal = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `book-card${isFinal ? " final-book-card" : ""}`;
  button.innerHTML = `
    <span class="book-number">BOOK ${book.roman}</span>
    <span class="book-title"></span>
    <span class="book-year">${book.year}</span>`;
  button.querySelector(".book-title").textContent = book.title;
  button.addEventListener("click", () => openBook(book, isFinal));
  return button;
}

function buildLibrary() {
  const memoryContainer = $("#memory-books");
  memories.forEach(book => memoryContainer.appendChild(createBookCard(book)));
  const finalBook = { roman: "XII", year: "2026", title: "Yet to Come" };
  $("#final-book").appendChild(createBookCard(finalBook, true));
}

function openBook(book, isFinal) {
  $("#open-book-year").textContent = book.year;
  $("#open-book-title").textContent = book.title;
  $("#open-book-memory").textContent = isFinal ? "" : book.text;
  $("#open-book-memory").classList.toggle("hidden", isFinal);
  $("#final-book-inscription").classList.toggle("hidden", !isFinal);
  $("#page-number").textContent = `— ${book.roman} —`;
  $("#book-overlay").classList.remove("hidden");
  $("#close-book").focus();
}
function closeBook() {
  $("#book-overlay").classList.add("hidden");
}

function playAudio(id) {
  const audio = document.getElementById(id);
  if (!audio) return;
  audio.currentTime = 0;
  const playback = audio.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(() => {
      // Mobile browsers may block automatic playback. The replay controls remain available.
    });
  }
}

// Start the opening narration only after the visitor taps the summons prompt.
// This respects mobile browser autoplay restrictions.
const beginSummonsButton = document.getElementById("begin-summons");
const summonsAudioControls = document.getElementById("summons-audio-controls");
if (beginSummonsButton) {
  beginSummonsButton.addEventListener("click", () => {
    playAudio("summons-audio");
    beginSummonsButton.textContent = "Replay the summons";
    if (summonsAudioControls) summonsAudioControls.classList.remove("hidden");
  });
}

// Play the warning when its section enters view.
const consentSection = document.getElementById("consent-section");
if (consentSection && "IntersectionObserver" in window) {
  let warningPlayed = false;
  const warningObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !warningPlayed) {
        warningPlayed = true;
        playAudio("warning-audio");
      }
    });
  }, { threshold: 0.35 });
  warningObserver.observe(consentSection);
}

$$("[data-audio]").forEach(button => {
  button.addEventListener("click", () => playAudio(button.dataset.audio));
});

let audioMuted = false;
$$(".mute-toggle").forEach(button => {
  button.addEventListener("click", () => {
    audioMuted = !audioMuted;
    $$("audio").forEach(audio => audio.muted = audioMuted);
    $$(".mute-toggle").forEach(control => control.textContent = audioMuted ? "Unmute audio" : "Mute audio");
  });
});

$("#consent-button").addEventListener("click", () => {
  const rose = $(".rose-wrap");
  rose.classList.add("fade-away");
  showStage("#stage-archives");
  $("#library-intro").classList.remove("hidden");
  $("#library-room").classList.add("hidden");
  $("#interruption").classList.add("hidden");
  playAudio("laugh-audio");
});

$("#light-button").addEventListener("click", () => {
  $("#light-response").textContent = "A wise choice… for now. The archives will be waiting, should you change your mind.";
});

$("#enter-library").addEventListener("click", () => {
  $("#library-intro").classList.add("hidden");
  const laughAudio = document.getElementById("laugh-audio");
  if (laughAudio) laughAudio.pause();
  $("#library-room").classList.remove("hidden");
  $("#interruption").classList.remove("hidden");
});

$("#close-book").addEventListener("click", closeBook);
$("#book-overlay").addEventListener("click", event => {
  if (event.target.id === "book-overlay") closeBook();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBook();
});

$("#continue-button").addEventListener("click", () => {
  showStage("#stage-greeting");
  startCelebration();
});

function createCandles() {
  const container = $("#candles");
  for (let i = 0; i < 27; i++) {
    const candle = document.createElement("span");
    candle.className = "candle";
    container.appendChild(candle);
  }
}
function launchConfetti() {
  const layer = $("#confetti-layer");
  layer.innerHTML = "";
  const colours = ["#a92c47", "#6b172e", "#d0ad66", "#f0dfbd", "#8f243b"];
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--confetti-color", colours[i % colours.length]);
    piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
    piece.style.setProperty("--duration", `${3 + Math.random() * 3}s`);
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    layer.appendChild(piece);
  }
  window.setTimeout(() => layer.innerHTML = "", 7500);
}
let celebrationTimer;
function startCelebration() {
  window.clearInterval(celebrationTimer);
  const candles = $$(".candle");
  candles.forEach(candle => candle.classList.remove("lit"));
  launchConfetti();
  let index = 0;
  celebrationTimer = window.setInterval(() => {
    if (index >= candles.length) {
      window.clearInterval(celebrationTimer);
      return;
    }
    candles[index].classList.add("lit");
    index++;
  }, 110);
}
$("#replay-celebration").addEventListener("click", startCelebration);

buildLibrary();
createCandles();
