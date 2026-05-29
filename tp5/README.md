# CG 2025/2026

## Group T03G07

## TP 5 Notes

- In Exercise 1, we created custom vertex and fragment shaders to color the teapot based on the screen-space position of its fragments. A varying variable passes the transformed vertex position from the vertex shader to the fragment shader, which then outputs yellow for fragments with y > 0.5 and blue otherwise, producing a clear color split across the teapot. The main difficulty was understanding that the position used for the color threshold had to be the post-transformation position (as stored in gl_Position) rather than the original vertex attribute, and correctly setting up the varying to bridge the two shader stages.

![Screenshot 1](screenshots/cg-t03g07-tp5-1.png)

- Still in Exercise 1, we modified the animation shader to apply a sinusoidal back-and-forth translation along the X axis, driven by the scaleFactor uniform from the interface. Getting the offset to behave smoothly required some experimentation with how to combine the timeFactor and scaleFactor inside the sin() function. We also implemented a Grayscale fragment shader, based on the Sepia example, that converts the sampled texture color to luminance using the weighted formula (L = 0.299R + 0.587G + 0.114B) and assigns it to all RGB components.

![Screenshot 2](screenshots/cg-t03g07-tp5-2.png)

- In Exercise 2, we created the water.vert and water.frag shaders based on the texture2 examples, and replaced the scene textures with waterTex.jpg and waterMap.jpg. The vertex shader uses waterMap.jpg as a height map to displace vertices along their normals, simulating a water surface with depth. We then animated the plane by varying the texture coordinates over time through a time-dependent uniform, producing a continuous rippling wave effect. The trickiest part was correctly binding the second texture to texture unit 1 and ensuring the uniform sampler2D in the shader referenced the right unit, as well as fine-tuning the displacement amplitude so the waves looked realistic without distorting the plane excessively. Following our teacher's suggestion, we also found that using different animation speeds for the S and T texture coordinate offsets (instead of the same factor for both) produces a much more realistic water effect, as it breaks the uniform diagonal scrolling and introduces the kind of asymmetric wave motion seen in real water.

![Screenshot 3](screenshots/cg-t03g07-tp5-3.png)
