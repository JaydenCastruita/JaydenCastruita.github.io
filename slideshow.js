document.querySelectorAll(".slideshow-group").forEach((group) => {
  const slides = group.querySelectorAll(".mySlides");
  const dots = group.querySelectorAll(".dot");
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.style.display = i === current ? "block" : "none";
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  group.querySelector(".prev").addEventListener("click", () => {
    showSlide(current - 1);
  });

  group.querySelector(".next").addEventListener("click", () => {
    showSlide(current + 1);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => showSlide(i));
  });

  showSlide(0);
});

document.querySelectorAll(".mySlides").forEach((slide) => {
  const image = slide.querySelector("img");

  slide.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const box = slide.getBoundingClientRect();
    slide.style.setProperty("--zoom-x", `${(event.clientX - box.left) / box.width * 100}%`);
    slide.style.setProperty("--zoom-y", `${(event.clientY - box.top) / box.height * 100}%`);
  });
});