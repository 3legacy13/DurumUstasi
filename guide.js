const scene = document.getElementById("scene");
const controls = Array.from(document.querySelectorAll(".chapters button"));
controls.forEach(control => {
  control.addEventListener("click", () => {
    if (control.getAttribute("aria-pressed") === "true") return;
    controls.forEach(button => button.setAttribute("aria-pressed", String(button === control)));
    scene.src = "./assets/" + control.dataset.file + ".jpg";
    scene.alt = control.dataset.alt;
    if (window.matchMedia("(max-width:760px)").matches && scene.getBoundingClientRect().top < 0) {
      scene.scrollIntoView({block:"start"});
    }
  });
});
