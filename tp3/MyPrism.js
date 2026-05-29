import {CGFobject} from '../lib/CGF.js';
/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
    constructor(scene, slices, stacks){
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        const ang = 2 * Math.PI / this.slices;
        const stackHeight = 1.0 / this.stacks;

        for (let j = 0; j < this.stacks; j++) {
            const z0 = j * stackHeight;
            const z1 = (j + 1) * stackHeight;

            for (let i = 0; i < this.slices; i++) {
                const x1 = Math.cos(i * ang);
                const y1 = Math.sin(i * ang);
                const x2 = Math.cos((i + 1) * ang);
                const y2 = Math.sin((i + 1) * ang);

                // vectors of base plane
                const v1x = x2 - x1;  
                const v1y = y2 - y1;
                const v1z = 0;
                
                const v2x = 0;        
                const v2y = 0;
                const v2z = z1 - z0;

                // vectorial product
                let nx = v1y * v2z; // v1y * v2z - v1z * v2y (v1z = 0)
                let ny = -v1x * v2z; // v1z * v2x - v1x * v2z (v1z = 0, v2x = 0)
                let nz = 0; // v1x * v2y - v1y * v2x (v2y = 0)

                // vector normalization
                const length = Math.sqrt(nx*nx + ny*ny + nz*nz);
                nx /= length;
                ny /= length;
                nz /= length;

                this.vertices.push(x1, y1, z0);
                this.vertices.push(x2, y2, z0);
                this.vertices.push(x1, y1, z1);
                this.vertices.push(x2, y2, z1);

                for (let k = 0; k < 4; k++) {
                    this.normals.push(nx, ny, nz);
                }

                const base = 4 * (i + j * this.slices);
                this.indices.push(base, base + 1, base + 2);
                this.indices.push(base + 1, base + 3, base + 2);
            }
        }

        //this.rotate(-Math.PI / 2, 1, 0, 0); // rotate Z → Y
        //this.scale(1, 1, 5);                // height

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    updateBuffers(complexity){
        this.slices = 3 + Math.round(9 * complexity); //complexity varies 0-1, so slices varies 3-12

        // reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }

}