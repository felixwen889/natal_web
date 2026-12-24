
const CONFIG = {
  partnerName: "My Love",
  yourName: "Your Favorite Person"
};

// =====================================
// ANIMASI SALJU
// =====================================

const snowContainer = document.getElementById("snowContainer");

function createSnowflake() {
  if (!snowContainer) return;

  const snowflake = document.createElement("span");

  snowflake.classList.add("snowflake");
  snowflake.textContent = "❄";
  snowflake.style.left = Math.random() * 100 + "vw";
  snowflake.style.fontSize = (Math.random() * 10 + 8) + "px";
  snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 10000);
}

setInterval(createSnowflake, 380);


// =====================================
// ANIMASI SCROLL
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


// =====================================
// MEMBUKA SURAT CINTA
// =====================================

const openLetterButton = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

if (openLetterButton && letterContent) {
  openLetterButton.addEventListener("click", () => {
    const isOpen = letterContent.classList.toggle("show");

    openLetterButton.textContent = isOpen
      ? "Close Letter ♥"
      : "Open Letter ♥";

    if (isOpen) {
      for (let i = 0; i < 8; i++) {
        setTimeout(createHeart, i * 120);
      }

      setTimeout(() => {
        letterContent.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 200);
    }
  });
}


// =====================================
// EFEK HATI
// =====================================

function createHeart() {
  const heart = document.createElement("div");

  heart.textContent = "♥";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.color = "#d8b66a";
  heart.style.fontSize = "20px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "100";
  heart.style.transition = "transform 2s ease, opacity 2s ease";

  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = "translateY(-180px)";
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 2200);
}


// =====================================
// BACKGROUND CHRISTMAS MUSIC
// =====================================

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");

let musicPlaying = false;

if (backgroundMusic && musicButton) {

  backgroundMusic.volume = 0.35;

  musicButton.addEventListener("click", async () => {

    if (!musicPlaying) {

      try {
        await backgroundMusic.play();

        musicPlaying = true;
        musicButton.textContent = "♫ Pause Music";

      } catch (error) {

        console.error("Musik gagal diputar:", error);
        musicButton.textContent = "♫ Try Again";

      }

    } else {

      backgroundMusic.pause();

      musicPlaying = false;
      musicButton.textContent = "♫ Play Music";

    }

  });

  backgroundMusic.addEventListener("ended", () => {
    musicPlaying = false;
    musicButton.textContent = "♫ Play Music";
  });

  backgroundMusic.addEventListener("error", () => {
    musicButton.textContent = "♫ Audio Error";
    console.error("File musik tidak ditemukan atau tidak dapat dibaca.");
  });
}


// =====================================
// JUDUL WEBSITE
// =====================================

document.title = `Our Little Christmas - ${CONFIG.partnerName}`;

console.log("Our Little Christmas is ready! ❤️");
