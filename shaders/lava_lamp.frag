// name: Lava Lamp
// description: Organic glowing blobs drift and merge in slow thermal currents.
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;

float blob(vec2 st, vec2 center, float radius) {
    float d = length(st - center);
    return radius / (d * d);
}

float noise(vec2 p) {
    return sin(p.x * 3.1 + u_time * 0.4)
         * sin(p.y * 2.7 + u_time * 0.3)
         + sin(p.x * 1.9 - p.y * 2.3 + u_time * 0.5) * 0.5;
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    st.x *= u_resolution.x / u_resolution.y; // correct for aspect ratio

    float t = u_time * 0.25;

    // Six blobs drifting on slow sine paths
    float field = 0.0;
    field += blob(st, vec2(0.5 + 0.3 * sin(t * 1.1),        0.5 + 0.3 * sin(t * 0.7)),        0.018);
    field += blob(st, vec2(0.3 + 0.2 * sin(t * 0.9 + 1.0),  0.4 + 0.35 * sin(t * 1.3)),       0.015);
    field += blob(st, vec2(0.7 + 0.2 * sin(t * 1.4 + 2.0),  0.6 + 0.25 * sin(t * 0.8 + 1.0)), 0.017);
    field += blob(st, vec2(0.5 + 0.35 * sin(t * 0.6 + 3.0), 0.3 + 0.2 * sin(t * 1.2 + 0.5)),  0.013);
    field += blob(st, vec2(0.4 + 0.25 * sin(t * 1.0 + 4.0), 0.7 + 0.2 * sin(t * 0.9 + 2.0)),  0.016);
    field += blob(st, vec2(0.6 + 0.2 * sin(t * 1.3 + 1.5),  0.5 + 0.3 * sin(t * 1.1 + 3.0)),  0.014);

    // Add noise to break up the perfectly smooth motion
    field += noise(st + t) * 0.04;

    // Soft threshold — blobs merge where field is strong
    float core   = smoothstep(0.6, 1.2, field);
    float glow   = smoothstep(0.2, 0.8, field) * 0.6;
    float halo   = smoothstep(0.05, 0.35, field) * 0.15;

    // Colour: deep amber → orange → pale yellow-white at the hot core
    vec3 colA  = vec3(0.8,  0.15, 0.0);   // deep orange-red
    vec3 colB  = vec3(1.0,  0.5,  0.05);  // amber
    vec3 colC  = vec3(1.0,  0.92, 0.6);   // hot pale yellow

    vec3 color = vec3(0.0);
    color += colA * halo;
    color += colB * glow;
    color += colC * core;

    // Subtle vignette to frame it
    float vignette = 1.0 - length(st - vec2(0.5 * u_resolution.x / u_resolution.y, 0.5)) * 0.6;
    color *= clamp(vignette, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
}