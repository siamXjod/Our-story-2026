// OUR LITTLE FOREVER — customize the password and content here.
const PASSWORD = "442025";

const lockScreen = document.getElementById("lock-screen");
const site = document.getElementById("site");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("password-error");

function unlock() {
  if (passwordInput.value === PASSWORD) {
    errorMessage.textContent = "";
    lockScreen.classList.add("unlocking");
    lockScreen.style.transition = "opacity .8s ease, transform .8s ease";
    lockScreen.style.opacity = "0";
    lockScreen.style.transform = "scale(1.04)";
    setTimeout(() => {
      lockScreen.remove();
      site.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 820);
  } else {
    errorMessage.textContent = "That's not our little secret! ❤️";
    passwordInput.value = "";
    passwordInput.focus();
    passwordInput.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}], {duration:260});
  }
}
document.getElementById("unlock-btn").addEventListener("click", unlock);
passwordInput.addEventListener("keydown", e => { if (e.key === "Enter") unlock(); });

// Countdown to the next January 1st, using Bangladesh time.
function nextNewYearDhaka() {
  const year = Number(new Intl.DateTimeFormat("en", {timeZone:"Asia/Dhaka",year:"numeric"}).format(new Date()));
  // January 1 at 00:00 in Dhaka (UTC+06:00) is December 31 at 18:00 UTC.
  return Date.UTC(year + 1, 0, 1, 0, 0, 0) - (6 * 60 * 60 * 1000);
}
let targetTime = nextNewYearDhaka();
function updateCountdown() {
  let diff = targetTime - Date.now();
  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    document.getElementById("celebration").classList.remove("hidden");
    document.getElementById("countdown-caption").textContent = "A new chapter begins. May it be filled with love.";
    targetTime = nextNewYearDhaka();
    return;
  }
  const day = Math.floor(diff / 86400000); diff %= 86400000;
  const hour = Math.floor(diff / 3600000); diff %= 3600000;
  const minute = Math.floor(diff / 60000); diff %= 60000;
  const second = Math.floor(diff / 1000);
  document.getElementById("days").textContent = String(day).padStart(2,"0");
  document.getElementById("hours").textContent = String(hour).padStart(2,"0");
  document.getElementById("minutes").textContent = String(minute).padStart(2,"0");
  document.getElementById("seconds").textContent = String(second).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown, 1000);

// Photo lightbox.
const photoPaths = [
  "assets/memory-01.webp","assets/memory-02.webp","assets/memory-03.webp",
  "assets/memory-04.webp","assets/memory-05.png","assets/memory-06.webp"
];
let activePhoto = 0;
const photoModal = document.getElementById("photo-modal");
const modalImage = document.getElementById("modal-image");
function showPhoto(index) {
  activePhoto = (index + photoPaths.length) % photoPaths.length;
  modalImage.src = photoPaths[activePhoto];
  document.getElementById("modal-count").textContent = `${String(activePhoto+1).padStart(2,"0")} / 06`;
  photoModal.classList.remove("hidden");
}
document.querySelectorAll(".photo-card").forEach(card => card.addEventListener("click", () => showPhoto(Number(card.dataset.photo))));
document.querySelector(".modal-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
document.querySelector(".modal-next").addEventListener("click", () => showPhoto(activePhoto + 1));

// Letter envelope.
const envelope = document.getElementById("envelope");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  setTimeout(() => document.getElementById("letter-modal").classList.remove("hidden"), 420);
});
document.querySelectorAll(".modal-close").forEach(btn => btn.addEventListener("click", () => {
  photoModal.classList.add("hidden");
  document.getElementById("letter-modal").classList.add("hidden");
}));
[photoModal, document.getElementById("letter-modal")].forEach(modal => modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
}));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    photoModal.classList.add("hidden");
    document.getElementById("letter-modal").classList.add("hidden");
  }
  if (!photoModal.classList.contains("hidden") && e.key === "ArrowRight") showPhoto(activePhoto + 1);
  if (!photoModal.classList.contains("hidden") && e.key === "ArrowLeft") showPhoto(activePhoto - 1);
});

// Secret surprise.
document.getElementById("surprise-btn").addEventListener("click", () => {
  document.getElementById("surprise-message").classList.toggle("hidden");
});

// Optional song: add your own MP3 as assets/our-song.mp3.
const audio = document.getElementById("our-song");
const musicButton = document.getElementById("music-toggle");
musicButton.addEventListener("click", async () => {
  if (!audio.getAttribute("src") || audio.getAttribute("src").includes("our-song.mp3") && !await fileExists("assets/our-song.mp3")) {
    musicButton.innerHTML = "♫ <span>Add our-song.mp3</span>";
    return;
  }
  try {
    if (audio.paused) { await audio.play(); musicButton.innerHTML = "Ⅱ <span>Pause song</span>"; }
    else { audio.pause(); musicButton.innerHTML = "♫ <span>Our song</span>"; }
  } catch { musicButton.innerHTML = "♫ <span>Song unavailable</span>"; }
});
async function fileExists(path) {
  try { const response = await fetch(path, {method:"HEAD"}); return response.ok; }
  catch { return false; }
}