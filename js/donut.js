// Based on donut.c by Andy Sloane: https://www.a1k0n.net/2011/07/20/donut-math.html
const WIDTH = 80
const HEIGHT = 42
const EXTENT = 0.75
const SCALE_X = (WIDTH / 2 - 0.5) / EXTENT
const SCALE_Y = (HEIGHT / 2 - 0.5) / EXTENT
const SHADES = '.,-~:;=!*#$@'
const SPEED_A = 0.0012
const SPEED_B = 0.0006

function frame(a, b) {
  const chars = Array(WIDTH * HEIGHT).fill(' ')
  const depth = Array(WIDTH * HEIGHT).fill(0)
  const [sinA, cosA, sinB, cosB] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b)]

  for (let theta = 0; theta < 2 * Math.PI; theta += 0.04) {
    const [sinT, cosT] = [Math.sin(theta), Math.cos(theta)]
    const circle = cosT + 2
    for (let phi = 0; phi < 2 * Math.PI; phi += 0.01) {
      const [sinP, cosP] = [Math.sin(phi), Math.cos(phi)]
      const inverseZ = 1 / (sinP * circle * sinA + sinT * cosA + 5)
      const t = sinP * circle * cosA - sinT * sinA
      const x = Math.floor(WIDTH / 2 + SCALE_X * inverseZ * (cosP * circle * cosB - t * sinB))
      const y = Math.floor(HEIGHT / 2 + SCALE_Y * inverseZ * (cosP * circle * sinB + t * cosB))
      const index = x + WIDTH * y
      if (y >= 0 && y < HEIGHT && x >= 0 && x < WIDTH && inverseZ > depth[index]) {
        depth[index] = inverseZ
        const light = Math.floor(8 * ((sinT * sinA - sinP * cosT * cosA) * cosB - sinP * cosT * sinA - sinT * cosA - cosP * cosT * sinB))
        chars[index] = SHADES[Math.max(light, 0)]
      }
    }
  }

  return Array.from({ length: HEIGHT }, (_, row) => chars.slice(row * WIDTH, (row + 1) * WIDTH).join('')).join('\n')
}

const donut = document.getElementById("donut");
donut.textContent = frame(1, 1);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const start = performance.now();
  const spin = now => {
    const elapsed = now - start;
    donut.textContent = frame(1 + elapsed * SPEED_A, 1 + elapsed * SPEED_B);
    requestAnimationFrame(spin);
  };
  requestAnimationFrame(spin);
}
