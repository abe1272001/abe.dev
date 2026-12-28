import { fragmentShader, vertexShader } from './shaders'

const UNIFORMS = [
  'uSize',
  'uTime',
  'uOpen',
  'uPulse',
  'uLag',
  'uGlow',
  'uDrag',
  'uNear',
  'uMx',
  'uCount',
  'uSeg',
  'uPx',
  'uDark',
  'uFill',
  'uPast',
] as const

type Uniform = (typeof UNIFORMS)[number]

/** [step, seconds]: think longer, call quickly, check, then go back once. */
const BEATS = [
  [0, 3.4],
  [1, 2.6],
  [2, 1.9],
  [3, 3],
  [1, 2.2],
  [2, 1.9],
  [3, 3.6],
] as const
const LOOP = BEATS.reduce((sum, [, seconds]) => sum + seconds, 0)
const CLOTH_STRIPS = 40
const REST_SPEED = 0.5
/** How fast the cloth drifts by itself, so it never stands still. */
const FLOW = 2.4
/** Seconds the last fold of a round takes to hand over to the first. */
const HANDOVER = 2.4

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

function beatAt(time: number) {
  const turn = Math.floor(time / LOOP)
  let left = time - turn * LOOP
  let index = 0
  while (index < BEATS.length - 1 && left >= BEATS[index][1]) {
    left -= BEATS[index][1]
    index += 1
  }
  const last = index === BEATS.length - 1
  return {
    step: BEATS[index][0],
    turn,
    fade: last ? 1 - clamp((left - 2.5) / 0.9, 0, 1) : 1,
  }
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export class SilkScene {
  /** The step a visitor is pointing at, or -1 to let the loop run. */
  hold = -1

  private gl: WebGL2RenderingContext | null = null
  private at = new Map<Uniform, WebGLUniformLocation | null>()
  private frame = 0
  private last = 0
  private visible = true
  private still = false
  private stage = -1

  private clock = 0
  private flow = 0
  private run = 0
  private turn = -1
  private pulse = 0.125
  private goal = 0.125
  private velocity = 0
  private lag = 0.125
  private glow = 0
  private past = { pulse: 0.125, lag: 0.125, glow: 0, left: 0 }
  private speed = REST_SPEED
  private drag = 0
  private near = 0
  private nearTo = 0
  private mx = 0.5
  private mxTo = 0.5
  private pointerX: number | null = null

  private readonly motion = matchMedia('(prefers-reduced-motion: reduce)')
  private readonly events = new AbortController()
  private readonly observers: { disconnect(): void }[] = []

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onStage: (stage: number) => void
  ) {
    const { signal } = this.events
    canvas.addEventListener(
      'webglcontextlost',
      (event) => {
        event.preventDefault()
        cancelAnimationFrame(this.frame)
      },
      { signal }
    )
    canvas.addEventListener('webglcontextrestored', () => this.setup(), {
      signal,
    })
    addEventListener('pointermove', this.move, { signal, passive: true })
    this.motion.addEventListener('change', this.resume, { signal })

    const resize = new ResizeObserver(this.redraw)
    resize.observe(canvas)
    const theme = new MutationObserver(this.redraw)
    theme.observe(document.documentElement, { attributeFilter: ['class'] })
    const view = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting
      this.resume()
    })
    view.observe(canvas)
    this.observers.push(resize, theme, view)

    this.setup()
  }

  /** Point at a step, or pass -1 to let go. */
  point(step: number) {
    this.hold = step
    this.redraw()
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    this.events.abort()
    this.observers.forEach((observer) => observer.disconnect())
  }

  private setup() {
    const gl = this.canvas.getContext('webgl2', { antialias: true })
    const program = gl && createProgram(gl)
    if (!gl || !program) {
      // Without WebGL the page keeps its plain line
      this.canvas.dataset.plain = ''
      return
    }
    gl.useProgram(program)
    gl.bindVertexArray(gl.createVertexArray())
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    UNIFORMS.forEach((name) =>
      this.at.set(name, gl.getUniformLocation(program, name))
    )
    this.gl = gl
    this.resume()
  }

  private readonly resume = () => {
    cancelAnimationFrame(this.frame)
    this.last = 0
    this.still = this.motion.matches
    if (this.still) this.draw(0)
    else if (this.visible) this.frame = requestAnimationFrame(this.tick)
  }

  private readonly redraw = () => {
    if (this.still) this.draw(0)
  }

  private readonly tick = (now: number) => {
    this.draw(this.last ? Math.min(0.05, (now - this.last) / 1000) : 0)
    this.last = now
    this.frame = requestAnimationFrame(this.tick)
  }

  private readonly move = ({ clientX, clientY }: PointerEvent) => {
    const box = this.canvas.getBoundingClientRect()
    const inside = clientY > box.top && clientY < box.bottom
    this.nearTo = inside ? 1 : 0
    this.mxTo = (clientX - box.left) / box.width
    if (inside && this.pointerX !== null) {
      const push = (clientX - this.pointerX) * 0.014
      this.speed = clamp(this.speed + push, -7, 7)
    }
    this.pointerX = clientX
  }

  /** Moves everything on by `dt` seconds. */
  private step(dt: number) {
    const go = (rate: number) => 1 - Math.exp(-dt * rate)
    const held = this.hold >= 0

    this.clock += dt
    this.flow += dt * FLOW
    if (!held && this.clock > 1.2) this.run += dt
    const beat = beatAt(this.run)
    const open = 1 - Math.pow(1 - Math.min(1, this.clock / 2.6), 3)
    const goal = 0.125 + (held ? this.hold : beat.step) * 0.25

    // A new round starts from the left instead of sweeping back: the last fold
    // flattens where it is while the first one rises
    this.past.left = Math.max(0, this.past.left - dt / HANDOVER)
    this.past.glow -= this.past.glow * go(4.5)
    if (this.turn !== beat.turn) {
      if (this.turn >= 0) {
        const { pulse, lag, glow } = this
        this.past = { pulse, lag, glow, left: 1 }
      }
      this.turn = beat.turn
      this.pulse = this.lag = this.goal = goal
      this.velocity = this.glow = 0
    }

    // The goal glides over, a spring leads, and the edges follow it late.
    // Pointing at a step answers faster than the loop moves by itself.
    const reach = (held ? 1.6 : 0.36) * dt
    this.goal += clamp((goal - this.goal) * go(held ? 14 : 5), -reach, reach)
    const pull = held ? 4.1 : 3.2
    for (let i = 0; i < 4; i++) {
      this.velocity +=
        (((this.goal - this.pulse) * pull * pull - this.velocity * 2 * pull) *
          dt) /
        4
      this.pulse += (this.velocity * dt) / 4
    }
    this.lag += (this.pulse - this.lag) * go(2.4)
    this.glow +=
      ((held ? 1 : beat.fade) * open - this.glow) * go(held ? 8 : 4.5)

    this.speed += (REST_SPEED - this.speed) * go(1.4)
    const drag = clamp((this.speed - REST_SPEED) * 0.28, -1, 1)
    this.drag += (drag - this.drag) * go(3)
    this.mx += (this.mxTo - this.mx) * go(7)
    this.near += (this.nearTo - this.near) * go(4)
    return open
  }

  /** The single picture shown when motion is reduced. */
  private settle() {
    this.pulse = this.lag = 0.125 + (this.hold >= 0 ? this.hold : 1) * 0.25
    this.glow = 1
    this.past.left = this.past.glow = 0
    return 1
  }

  private draw(dt: number) {
    const { gl, canvas } = this
    const width = canvas.offsetWidth
    if (!gl || !width) return

    const open = this.still ? this.settle() : this.step(dt)
    const ratio = Math.min(2, devicePixelRatio || 1)
    const w = Math.round(width * ratio)
    const h = Math.round(canvas.offsetHeight * ratio)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }

    const small = width < 640
    const threads = small ? 34 : 54
    const segments = small ? 260 : 420
    const vertices = (segments + 1) * 2
    const set = (name: Uniform, value: number) =>
      gl.uniform1f(this.at.get(name) ?? null, value)

    gl.viewport(0, 0, w, h)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(this.at.get('uSize') ?? null, w, h)
    set('uTime', this.flow)
    set('uOpen', open)
    set('uPulse', this.pulse)
    set('uLag', this.lag)
    set('uGlow', this.glow)
    const { past } = this
    const share = past.left * past.left * (3 - 2 * past.left)
    gl.uniform4f(
      this.at.get('uPast') ?? null,
      past.pulse,
      past.lag,
      share,
      past.glow
    )
    set('uDrag', this.drag)
    set('uNear', this.near)
    set('uMx', this.mx)
    set('uSeg', segments)
    set('uPx', ratio)
    set('uDark', document.documentElement.classList.contains('dark') ? 1 : 0)

    set('uFill', 1)
    set('uCount', CLOTH_STRIPS)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, vertices, CLOTH_STRIPS)
    set('uFill', 0)
    set('uCount', threads)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, vertices, threads)

    const stage = clamp(Math.floor(this.pulse * 4), 0, 3)
    if (stage !== this.stage) {
      this.stage = stage
      this.onStage(stage)
    }
  }
}
