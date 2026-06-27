// name: Gradient Pulse
// description: A slow vertical gradient that breathes between two hues over time.
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float pulse = 0.5 + 0.5 * sin(u_time);
    vec3 colorA = vec3(0.1, 0.2, 0.4);
    vec3 colorB = vec3(0.9, 0.4, 0.3);
    vec3 color = mix(colorA, colorB, st.y * pulse);
    gl_FragColor = vec4(color, 1.0);
}
