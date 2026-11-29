(() => {
  const nepeta = document.getElementById("nepeta");
  let x = 0;
  let y = window.innerHeight;
  let width = 187;
  let height = 220;
  let velocity = { x: 6, y: 0 };
  let gravity = 0.5;
  let direction = 1;

  const sound = new Audio("/sounds/meow.mp3");
  nepeta.addEventListener("click", () => {
    sound.cloneNode().play();
  });

  (function update() {
    x += velocity.x * direction;
    y += velocity.y;
    velocity.y += gravity;

    if (x < 0) {
      x = 0;
      direction = 1;
    } else if (x > window.innerWidth - width) {
      x = window.innerWidth - width;
      direction = -1;
    }

    if (y < 0) {
      y = 0;
      velocity.y = 0;
    } else if (y > window.innerHeight - height) {
      y = window.innerHeight - height;
      velocity.y = -7;
    }

    if (nepeta) {
      nepeta.style.left = `${x}px`;
      nepeta.style.top = `${y}px`;
      nepeta.style.transform = `scaleX(${direction})`;
    }

    setTimeout(update, 1000 / 60);
  })();
})();