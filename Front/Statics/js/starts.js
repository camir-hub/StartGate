// stars.js – Simulación de estrellas en el espacio
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

// Ajustar tamaño del canvas al de la ventana
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Crear estrellas
const stars = [];
const numStars = 800;

for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.2,
    opacity: Math.random(),
    speed: 0.01 + Math.random() * 0.04
  });
}

// Animar estrellas
function animate() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let star of stars) {
    // Parpadeo suave
    star.opacity += (Math.random() - 0.5) * star.speed;
    star.opacity = Math.max(0.1, Math.min(1, star.opacity));

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();