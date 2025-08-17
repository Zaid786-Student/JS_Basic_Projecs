
  const slides = document.querySelectorAll(".slide");
  let current = 0;

  function showSlide(index) {
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slides[index].style.display = "block";
}

  // Show first slide initially
  showSlide(current);

  document.getElementById("next").addEventListener("click", () => {
    current++;
    if (current >= slides.length) current = 0;
    showSlide(current);
  });

  document.getElementById("prev").addEventListener("click", () => {
    current--;
    if (current < 0) current = slides.length - 1;
    showSlide(current);
  });


