const images = [
  "img-14.png",
  "img-21.png",
  "img-22.png",
  "img-20.png",
  "img-17.png",
  "img-1.png",
  "img-2.png",
  "img-5.png",
  "img-7.png",
];

const slider = document.querySelector("[data-slider]");
const prevBtn = document.querySelector("[data-prevBtn]");
const nextBtn = document.querySelector("[data-nextBtn]");

let currentIndex = 0;
const ANIMATION_TIME = 0.5;

const setupSlides = () => {
  images.forEach((imageUrl, index) => {
    const img = document.createElement("img");
    img.classList.add("image");
    img.src = "./image/png/".concat(imageUrl);
    img.dataset.index = index;
    img.alt = `slide ${index + 1}`;

    slider.appendChild(img);
  });

  const firstClone = slider.firstElementChild.cloneNode(true);
  const lastClone = slider.lastElementChild.cloneNode(true);

  slider.appendChild(firstClone);
  slider.insertBefore(lastClone, slider.firstChild);
};

const initSlider = () => {
  const slideWidth = slider.firstElementChild.offsetWidth;
  console.log(slideWidth);
  slider.style.transition = `none`;
  slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
};

const goToPrevSlide = () => {
  const slideWidth = slider.firstElementChild.offsetWidth;

  currentIndex--;
  slider.style.transition = `translate ${ANIMATION_TIME}s ease-in-out`;
  slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;

  slider.addEventListener(
    "transitionend",
    () => {
      if (currentIndex < 0) {
        currentIndex = images.length - 1;
        slider.style.transition = "none";
        slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
      }
    },
    { once: true }
  );
};

const goToNextSlide = () => {
  const slideWidth = slider.firstElementChild.offsetWidth;

  currentIndex++;
  slider.style.transition = `translate ${ANIMATION_TIME}s ease-in-out`;
  slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;

  if (currentIndex >= images.length) {
    nextBtn.disabled = true;
  }

  slider.addEventListener(
    "transitionend",
    () => {
      if (currentIndex >= images.length) {
        currentIndex = 0;
        slider.style.transition = "none";
        slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`;
        nextBtn.disabled = false;
      }
    },
    { once: true }
  );
};

prevBtn.addEventListener("click", goToPrevSlide);
nextBtn.addEventListener("click", goToNextSlide);

setupSlides();
initSlider();

window.addEventListener("resize", initSlider);
