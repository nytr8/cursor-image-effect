let divs = document.querySelectorAll(".divs");

divs.forEach((elem) => {
  let image = elem.querySelector("img"); // safer & correct

  elem.addEventListener("mouseenter", () => {
    image.style.opacity = 1;
  });

  elem.addEventListener("mouseleave", () => {
    image.style.opacity = 0;
  });

  elem.addEventListener("mousemove", (e) => {
    // get mouse position inside the div
    let rect = elem.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    image.style.left = `${x}px`;
    image.style.top = `${y}px`;
  });
});
