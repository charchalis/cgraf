precision mediump float;
 
uniform vec4 uBaseColor;
uniform vec4 uTipColor;
 
varying vec2  vTexCoord;
varying float vHeight;
 
void main(void) {
    // Slight darkening toward the base, lighter toward the tip
    gl_FragColor = mix(uBaseColor, uTipColor, vHeight);
}
