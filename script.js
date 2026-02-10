const startScreen = document.getElementById("startScreen");

const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const sceneEnd = document.getElementById("sceneEnd");

const dialog = document.getElementById("dialog");
const overlay = document.getElementById("overlay");
const butterfly = document.getElementById("butterfly");
const fireworks = document.getElementById("fireworks");

const bgmSoft = document.getElementById("bgmSoft");
const bgmFun = document.getElementById("bgmFun");
const typing = document.getElementById("typing");
const clap = document.getElementById("clap");

function show(scene) {
  [scene1, scene2, sceneEnd].forEach(s => s.classList.remove("active"));
  scene.classList.add("active");
}

function typeText(text, callback) {
  dialog.innerHTML = "";
  dialog.style.opacity = 1;
  let i = 0;
  typing.currentTime = 0;
  typing.play();

  const timer = setInterval(() => {
    dialog.innerHTML += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      typing.pause();
      if (callback) callback();
    }
  }, 55);
}

function fireworksBoom() {
  for (let i = 0; i < 25; i++) {
    const f = document.createElement("div");
    f.className = "firework";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = Math.random() * 100 + "%";
    fireworks.appendChild(f);
    setTimeout(() => f.remove(), 1000);
  }
}

/* START */
startScreen.onclick = () => {
  startScreen.style.display = "none";
  bgmSoft.volume = 0.3;
  bgmSoft.play();
  show(scene1);
};

/* SCENE 1 → SCENE 2 */
scene1.onclick = () => {
  show(scene2);
  dialog.style.opacity = 0;

  setTimeout(() => {
    typeText("🐶 sao cậu buồn vậy", () => {
      setTimeout(() => {
        typeText("🦆 tớ học giỏi mà chẳng có giấy khen :<", () => {
          overlay.classList.add("active");
        });
      }, 600);
    });
  }, 300);
};

/* BẮT BƯỚM */
butterfly.onclick = () => {
  overlay.classList.remove("active");

  bgmSoft.pause();
  bgmFun.volume = 0.6;
  bgmFun.play();

  show(sceneEnd);
  clap.play();
  fireworksBoom();
};
