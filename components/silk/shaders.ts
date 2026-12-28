/* A flat line that opens into a sheet of silk. Drawn twice: first the cloth
   between the threads (uFill = 1), then the threads themselves. */

export const vertexShader = `#version 300 es
precision highp float;
uniform vec2 uSize; uniform float uTime, uOpen, uPulse, uNear, uMx, uCount, uSeg, uPx, uDark, uLag, uDrag, uGlow, uFill;
// The fold of the round that just ended: position, trailing edge, share, glow
uniform vec4 uPast;
out vec4 vCol; out float vSide;
// t runs along the line, k across the cloth; P is where the current step is
float bell(float t, float c, float w) { float d = (t - c) / w; return exp(-d * d); }
// Folds of the current step and of the past one, which hands over its share
float fold(float t, float o, float w) {
  float now = mix(uPulse, uLag, abs(o)), past = mix(uPast.x, uPast.y, abs(o));
  return mix(bell(t, now, w), bell(t, past, w), uPast.z);
}
float heat(float t, float o, float w) {
  float now = mix(uPulse, uLag, abs(o)), past = mix(uPast.x, uPast.y, abs(o));
  return min(1., bell(t, now, w) * uGlow + bell(t, past, w) * uPast.w);
}
vec3 shape(float t, float k, float A) {
  float o = k * 2. - 1.;
  float phi = t * 8.6 - .5 + uTime * .15 + .40 * o + .86 * fold(t, o, .20) + uDrag * bell(t, uMx, .2);
  float w = .30 + .10 * sin(t * 5.2 - uTime * .19) + .22 * fold(t, o, .18) + .08 * uNear * bell(t, uMx, .14);
  w *= min(1., .55 + A * .2);
  float c = .20 * sin(t * 6.283 + uTime * .2) + .08 * sin(t * 12. - uTime * .16);
  float z = o * w * sin(phi);
  float y = c + o * w * cos(phi);
  return vec3((t * 2. - 1.) * A + z * .5, .74 * tanh(y / .74), z);
}
vec4 place(float t, float k) {
  float A = uSize.x / uSize.y;
  float gate = smoothstep(t * .6, t * .6 + .4, uOpen);
  float env = smoothstep(0.0, 0.16, t) * smoothstep(1.0, 0.84, t) * gate;
  vec3 q = shape(t, k, A);
  q = mix(vec3((t * 2. - 1.) * A, 0., 0.), q, env);
  float p = 1. / (1. - q.z * .30);
  return vec4(q.x / A, q.y * p, q.z, env);
}
void main() {
float t = float(gl_VertexID >> 1) / uSeg, side = float(gl_VertexID & 1) * 2. - 1., k = float(gl_InstanceID) / (uCount - 1.);
if (uFill > .5) {
    float q = (float(gl_InstanceID) + side * .5 + .5) / uCount, A = uSize.x / uSize.y;
    vec4 c = place(t, q), c1 = place(min(1., t + .004), q), c0 = place(max(0., t - .004), q), k1 = place(t, min(1., q + .02)), k0 = place(t, max(0., q - .02));
    vec3 e = (c1 - c0).xyz * vec3(A, 1., 1.), f = (k1 - k0).xyz * vec3(A, 1., 1.);
    vec3 N = cross(e, f); N /= length(N) + 1e-7;
    float back = N.z < 0. ? 1. : 0.; N = back > .5 ? -N : N;
    vec3 L = normalize(vec3(-.45, .72, .62));
    float dif = clamp(dot(N, L), 0., 1.);
    float spec = pow(clamp(dot(N, normalize(L + vec3(0., 0., 1.))), 0., 1.), 22.);
    float hot = heat(t, q * 2. - 1., .11);
    vec3 shade = mix(vec3(.96, .22, .58), vec3(.20, .03, .12), uDark);
    vec3 body = mix(vec3(1., .84, .92), vec3(.62, .13, .37), uDark);
    vec3 shine = mix(vec3(1., .97, .985), vec3(1., .62, .82), uDark);
    vec3 pinkc = mix(vec3(.98, .16, .55), vec3(.98, .22, .60), uDark);
    vec3 col = mix(shade, body, smoothstep(.25, .92, dif));
    col = mix(col, pinkc, hot * mix(.72, .5, dif));
    col = mix(col, shade, back * .30);
    col = mix(col, shine, spec * .85);
    float al = mix(mix(.44, .22, dif), mix(.34, .46, dif), uDark) + hot * .20 + spec * .30;
    al *= smoothstep(.05, .6, c.w);
    gl_Position = vec4(c.xy, 0., 1.); vCol = vec4(col, clamp(al, 0., .9)); vSide = 0.; return;
  }
  vec4 a = place(t, k), b = place(t + .0012, k);
vec2 d = (b.xy - a.xy) * uSize; vec2 n = normalize(vec2(-d.y, d.x) + 1e-6);
  vec4 up = place(t, min(1., k + .02)), dn = place(t, max(0., k - .02));
  vec2 g = (up.xy - dn.xy) * vec2(uSize.x / uSize.y, 1.); float gz = up.z - dn.z;
  float face = abs(gz) / (length(vec3(g, gz)) + 1e-5);
  float sheen = pow(1. - abs(face - .45), 5.);
  float front = clamp(a.z * 1.9 + .5, 0., 1.);
  float hot = heat(t, k * 2. - 1., .085);
  float edge = smoothstep(.93, 1., abs(k * 2. - 1.));
  float wide = mix(.45, .85, front) + hot * .55 + edge * .5;
  vec2 pos = a.xy + n * side * (wide + .6) * uPx / uSize;
  gl_Position = vec4(pos, 0., 1.);
  vec3 flat_ = mix(vec3(.80, .82, .85), vec3(.27, .27, .29), uDark);
  vec3 far = mix(vec3(.97, .62, .81), vec3(.46, .13, .31), uDark);
  vec3 near = mix(vec3(.74, .07, .44), vec3(.90, .34, .63), uDark);
  vec3 lit = mix(vec3(1., .52, .76), vec3(1., .66, .85), uDark);
  vec3 vivid = mix(vec3(.98, .06, .50), vec3(1., .33, .69), uDark);
  vec3 col = mix(far, near, smoothstep(.15, .95, front));
  col = mix(col, lit, sheen * .55);
  col = mix(col, vivid, hot * .92);
  col = mix(flat_, col, smoothstep(.0, .5, a.w));
  float al = mix(.14, .52, front) + sheen * .10 + hot * .34 + edge * .3;
  al = mix(k > .999 ? 1. : 0., al, smoothstep(.0, .35, a.w));
  vCol = vec4(col, clamp(al, 0., 1.)); vSide = side * (wide + .6) / wide;
}`

export const fragmentShader = `#version 300 es
precision highp float;
in vec4 vCol; in float vSide; out vec4 o;
void main() { float e = 1. - smoothstep(.55, 1.25, abs(vSide)); float a = vCol.a * e; o = vec4(vCol.rgb * a, a); }`
