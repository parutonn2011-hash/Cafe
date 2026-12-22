// ---------------------------------ハンバーガーメニュー-----------------------------


const ham = document.querySelector(".hamburger");
const nav = document.querySelector(".site-nav");

if (ham && nav) {
  // ボタンをクリックしたとき
  ham.addEventListener("click", () => {
    ham.classList.toggle("active");
    nav.classList.toggle("open");

    const isOpen = nav.classList.contains("open");

    ham.setAttribute("aria-expanded", isOpen);
    ham.setAttribute(
      "aria-label",
      isOpen ? "メニューを閉じる" : "メニューを開く"
    );
  });

  // メニュー内のリンクをクリックしたとき
  const navLinks = nav.querySelectorAll("a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      ham.classList.remove("active");
      nav.classList.remove("open");
      ham.setAttribute("aria-expanded", "false");
      ham.setAttribute("aria-label", "メニューを開く");
    });
  });
}

// ---------------------------------hero-----------------------------

const slides = document.querySelectorAll(".slide");
const heroText = document.querySelector(".hero-text");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showSlide(index) {
  slides[currentIndex].classList.remove("active");
  dots[currentIndex].classList.remove("active");

  currentIndex = index;

  slides[currentIndex].classList.add("active");
  dots[currentIndex].classList.add("active");

  if (heroText) {
    heroText.style.display = currentIndex === 0 ? "inline-block" : "none";
  }
}

// 自動で画像を切り替える
function changeSlide() {
  let nextIndex = currentIndex + 1;

  if (nextIndex >= slides.length) {
    nextIndex = 0;
  }

  showSlide(nextIndex);
}

// ドットをクリックしたとき
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

// hero画像切り替え
if (slides.length > 1) {
  setInterval(changeSlide, 4000);
}