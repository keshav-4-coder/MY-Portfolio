// The portrait behind ribbed glass. Where the light is, the glass turns clear.

// The middle of his face in the photo, from the left and from the bottom
const FACE = { x: 0.43, y: 0.755 }

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAGMENT = `
precision highp float;
uniform vec2 size, light;
uniform vec4 box;      // The photo: left, bottom, width, height in pixels
uniform float rib, reach, time, fade;
uniform sampler2D photo;

float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// A soft tube of light standing in the dark
float tube(vec2 p, float x, float width, float bright) {
  float d = abs(p.x - x);
  return bright * (exp(-d * d / (width * width)) + 0.16 * exp(-d / (width * 9.0)));
}

float room(vec2 p) {
  float w = size.x;
  float l = tube(p, box.x + box.z * (0.06 + 0.02 * sin(time * 0.31)), w * 0.004, 0.95);
  l += tube(p, box.x + box.z * (1.0 + 0.02 * sin(time * 0.23 + 2.0)), w * 0.0055, 0.75);
  // On a phone the words are underneath, so the tubes stop above them
  if (fade > 0.3) l *= smoothstep(box.y, box.y + box.w * 0.5, p.y);
  l += 0.2 * exp(-length(p - light) / (reach * 1.3));
  vec2 uv = (p - box.xy) / box.zw;
  if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
    vec4 c = texture2D(photo, vec2(uv.x, 1.0 - uv.y));
    float grey = dot(c.rgb, vec3(0.3, 0.59, 0.11));
    float near = exp(-pow(length(p - light) / (reach * 1.9), 2.0));
    float there = c.a * smoothstep(0.0, fade, uv.y);
    l = mix(l, pow(grey, 0.92) * (0.5 + 0.62 * near), there);
  }
  return l;
}

void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 away = p - light;
  float d = length(away);
  float ribbed = smoothstep(reach * 0.94, reach * 1.02, d);

  // Each rib is a small lens
  float across = fract(p.x / rib) - 0.5;
  vec2 bent = p;
  bent.x -= across * rib * 2.3 * ribbed;

  // The edge of the clear disc bends the picture too, like the rim of a drop
  float rim = smoothstep(reach * 0.84, reach * 0.99, d) * (1.0 - ribbed);
  bent -= normalize(away + 0.001) * rim * rim * reach * 0.13;

  float l = room(bent);

  // Light caught by the glass itself
  float slope = across * 2.0;
  float side = clamp(-away.x / size.x * 5.0, -1.0, 1.0);
  float glint = pow(max(0.0, 1.0 - abs(slope - side * 0.72) * 3.2), 3.0);
  float near = exp(-d / (reach * 2.4));
  l += ribbed * (glint * (0.035 + 0.3 * near) - 0.05 * pow(abs(slope), 6.0));
  float ring = exp(-pow((d - reach * 0.97) / (reach * 0.014), 2.0));
  l += ring * (0.18 + 0.75 * pow(max(0.0, dot(away / max(d, 1.0), normalize(vec2(-0.6, 0.8)))), 3.0));

  l += (noise(p + time) - 0.5) * 0.022;

  // Fade out at the left and bottom, where the page begins
  l *= smoothstep(0.0, size.y * 0.16, p.y);
  gl_FragColor = vec4(vec3(clamp(l, 0.0, 1.0)), 1.0);
}`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
  return shader
}

/** Draws into the canvas. Returns a way to stop, or null when the browser can't do it. */
export function startGlass(canvas, photo) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) return null
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const program = gl.createProgram()
  try {
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  } catch (error) {
    console.warn(error)
    return null
  }
  gl.linkProgram(program)
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(program, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
  const at = Object.fromEntries(['size', 'light', 'box', 'rib', 'reach', 'time', 'fade'].map((name) => [name, gl.getUniformLocation(program, name)]))

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo)
  for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value)
  }

  let frame = 0
  let seen = true
  let clock = 0
  let last = 0
  let held = null
  let release = 0
  let shape
  const light = { x: 0, y: 0 }

  const measure = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    gl.viewport(0, 0, canvas.width, canvas.height)
    const wide = width > 820
    // On a wide screen he stands on the right. On a phone he stands above his name.
    const tall = Math.min(height * (wide ? 0.9 : 0.54), (width * (wide ? 0.56 : 1.1) * 1194) / 970)
    const bottom = wide ? 0 : height - 74 - tall
    const across = (tall * 970) / 1194
    const left = wide ? width * 0.96 - across : (width - across) / 2
    shape = { ratio, width, height, left, across, tall, bottom, wide, reach: tall * (wide ? 0.262 : 0.245), rib: wide ? 26 : 16 }
    if (!light.x) Object.assign(light, face())
  }
  // Where the light rests: on his face, wandering a little
  const face = () => ({
    x: shape.left + shape.across * (FACE.x + (calm ? 0 : 0.045 * Math.sin(clock * 0.5))),
    y: shape.height - shape.bottom - shape.tall * (FACE.y + (calm ? 0 : 0.022 * Math.sin(clock * 0.77 + 1))),
  })

  const draw = () => {
    const { ratio, height, left, across, tall, bottom, wide, reach, rib } = shape
    gl.uniform2f(at.size, canvas.width, canvas.height)
    gl.uniform2f(at.light, light.x * ratio, (height - light.y) * ratio)
    gl.uniform4f(at.box, left * ratio, bottom * ratio, across * ratio, tall * ratio)
    gl.uniform1f(at.fade, wide ? 0.12 : 0.5)
    gl.uniform1f(at.rib, rib * ratio)
    gl.uniform1f(at.reach, reach * ratio)
    gl.uniform1f(at.time, clock)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const tick = (t) => {
    const dt = Math.min(t - last, 50) / 1000
    last = t
    clock += dt
    const goal = held ?? face()
    const pull = 1 - Math.exp(-dt * (held ? 9 : 2.2))
    light.x += (goal.x - light.x) * pull
    light.y += (goal.y - light.y) * pull
    draw()
    frame = seen ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (calm) return draw()
    if (!frame) frame = requestAnimationFrame((t) => { last = t; tick(t) })
  }

  const hold = (event) => {
    if (calm || !seen) return
    const box = canvas.getBoundingClientRect()
    clearTimeout(release)
    held = { x: event.clientX - box.left, y: event.clientY - box.top }
    if (event.pointerType !== 'mouse') release = setTimeout(letGo, 1600)
  }
  const letGo = () => { held = null }
  const resize = () => { measure(); draw() }

  const watcher = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    if (seen) wake()
  })
  watcher.observe(canvas)
  window.addEventListener('pointermove', hold, { passive: true })
  window.addEventListener('pointerdown', hold, { passive: true })
  document.addEventListener('mouseleave', letGo)
  window.addEventListener('resize', resize)
  measure()
  draw()
  wake()

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(release)
    watcher.disconnect()
    window.removeEventListener('pointermove', hold)
    window.removeEventListener('pointerdown', hold)
    document.removeEventListener('mouseleave', letGo)
    window.removeEventListener('resize', resize)
  }
}
