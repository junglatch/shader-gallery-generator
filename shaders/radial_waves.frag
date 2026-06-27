// name: Radial Waves
// description: Concentric rings rippling outward from the centre of the canvas.
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec2 center = st - 0.5;
    float dist = length(center);
    float wave = 0.5 + 0.5 * sin(dist * 40.0 - u_time * 2.0);
    vec3 color = vec3(wave * 0.8, wave * 0.4, 1.0 - wave);
    gl_FragColor = vec4(color, 1.0);
}
