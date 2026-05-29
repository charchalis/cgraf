attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;
 
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
 
// Wind uniforms
uniform float uTime;          // seconds, updated every frame
uniform float uWindStrength;  // 0..1 master strength
uniform vec2  uWindDir;       // normalised XZ direction
 
varying vec2  vTexCoord;
varying float vHeight;        // 0 (base) → 1 (tip), for colour gradient
 
void main(void) {
    vec3 pos = aVertexPosition;
 
    // aTextureCoord.y goes from 1 (base) to 0 (tip) in initBuffers,
    // so blade height fraction = 1 - texY
    float t = 1.0 - aTextureCoord.y;   // 0 at root, 1 at tip
 
    // Per-blade phase: use the vertex position as a cheap "blade ID"
    // so neighbouring blades don't sway in sync.
    float phase = aVertexPosition.x * 3.7 + aVertexPosition.z * 5.3;
 
    // Primary low-frequency sway
    float sway = sin(uTime * 1.8 + phase) * 0.06
               + sin(uTime * 2.9 + phase * 1.4) * 0.03;
 
    // Occasional stronger gust (higher frequency, smaller amplitude)
    sway += sin(uTime * 5.1 + phase * 0.7) * 0.015;
 
    // Apply only above the root (quadratic falloff keeps root pinned)
    float influence = t * t;
    float displacement = sway * uWindStrength * influence;
 
    pos.x += uWindDir.x * displacement;
    pos.z += uWindDir.y * displacement;   // uWindDir.y maps to world Z
 
    vTexCoord = aTextureCoord;
    vHeight   = t;
 
    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}
