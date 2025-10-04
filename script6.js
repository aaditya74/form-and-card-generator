// window event

const heading = document.getElementById("letter");

if (heading) {
  window.addEventListener("keydown", function(e) {
    if (e.key === " ") {
      heading.textContent = "SPACE";
    } else if (e.key.length === 1) {
      heading.textContent = e.key;
    }
  });
}
