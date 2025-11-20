let divs = document.querySelectorAll(".divs");
let img = document.querySelector(".divs img");

divs.forEach((elem) => {
  //   let rect = elem.getBoundingClientRect();
  elem.addEventListener("mouseenter", () => {
    // console.log("entered");
    elem.childNodes[1].style.opacity = 1;
  });
  elem.addEventListener("mouseleave", () => {
    // console.log("leave");
    elem.childNodes[1].style.opacity = 0;
  });
  elem.addEventListener("mousemove", (e) => {
    elem.childNodes[1].style.left = `${e.x}px`;
    elem.childNodes[1].style.top = `${e.y}px`;
  });
});
