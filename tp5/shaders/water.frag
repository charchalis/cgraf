#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform sampler2D uSampler2;
uniform float timeFactor;

void main() {
	vec4 color = texture2D(uSampler, vTextureCoord);
	vec4 filter = texture2D(uSampler2, vTextureCoord);
	
	// if we wanted to mix based on filter, we could, but typical water effect
	// just uses the water map for height. The instruction doesn't say red spots here, 
	// that was only in step 2 to "verify" the map was working.
	// We'll just display the water color, maybe adjusting it slightly or just displaying it.
	gl_FragColor = color;
}