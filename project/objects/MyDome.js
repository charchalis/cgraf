import { CGFobject } from '../../lib/CGF.js';

export class MyDome extends CGFobject {
    constructor(scene, slices, stacks, texScaleU = 1, texScaleV = 1) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.texScaleU = texScaleU;
        this.texScaleV = texScaleV;
        this.baseTexCoords = [];
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Latitude goes from 0 (top) to PI/2 (equator) — half sphere
        for (let stack = 0; stack <= this.stacks; stack++) {
            const phi = (stack / this.stacks) * (Math.PI / 2); // 0 to PI/2

            for (let slice = 0; slice <= this.slices; slice++) {
                const theta = (slice / this.slices) * 2 * Math.PI; // 0 to 2*PI

                const x = Math.cos(theta) * Math.sin(phi);
                const y = Math.cos(phi);              // up axis
                const z = Math.sin(theta) * Math.sin(phi);

                this.vertices.push(x, y, z);
                this.normals.push(-x, -y, -z);  
                this.baseTexCoords.push(slice / this.slices, 1 - stack / this.stacks);
                this.texCoords.push(
                    (slice / this.slices) * this.texScaleU,
                    (stack / this.stacks) * this.texScaleV
                );
            }
        }

        // Indices (two triangles per quad)
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = stack * (this.slices + 1) + slice;
                const second = first + this.slices + 1;

                //inside
                this.indices.push(first, second, first + 1);
                this.indices.push(second, second + 1, first + 1);

                //outside
                this.indices.push(first, first + 1, second);
                this.indices.push(second, first + 1, second + 1);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    setTexScale(texScaleU, texScaleV) {
        if (this.texScaleU === texScaleU && this.texScaleV === texScaleV) {
            return;
        }

        this.texScaleU = texScaleU;
        this.texScaleV = texScaleV;
        this.texCoords = [];
        for (let i = 0; i < this.baseTexCoords.length; i += 2) {
            this.texCoords.push(
                this.baseTexCoords[i] * this.texScaleU,
                this.baseTexCoords[i + 1] * this.texScaleV
            );
        }
        this.updateTexCoordsGLBuffers();
    }

    display() {
        this.scene.gl.cullFace(this.scene.gl.FRONT);
        super.display();
        this.scene.gl.cullFace(this.scene.gl.BACK);
    }
}