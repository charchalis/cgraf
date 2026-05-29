# CG 2025/2026

## Group T03G07

### TP 4 Notes


- In exercise 1, we mapped the texture "tangram.png" onto the vertices of each polygon in the figure. The main challenge was correctly defining the texture coordinates for each shape and understanding the orientation of the coordinate axes being used.

![Screenshot 1](screenshots/cg-t03g07-tp4-1.png)

- In exercise 2, we applied textures to all the squares in the MyUnitCubeQuad class developed in TP2. Initially, we expected the texture to appear blurred due to its relatively low resolution compared to the surfaces it covered, and because linear filtering is typically applied by default. However, when we attempted to adjust the filtering using
``` this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST) ```, the command had no visible effec. The texture was already sharp from the start.

![Screenshot 1](screenshots/cg-t03g07-tp4-2.png)