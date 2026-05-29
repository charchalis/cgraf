import { CGFobject } from '../../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of divisions around the Y axis (longitude)
 * @param stacks - Number of divisions along the Y axis (latitude)
 * @param inverted - If true, normals point inward (useful for sky domes)
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, inverted = false) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.inverted = inverted;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const normalDir = this.inverted ? -1 : 1;

        // Full sphere: latitude from -PI/2 (bottom) to PI/2 (top)
        for (let stack = 0; stack <= this.stacks * 2; stack++) {
            const phi = -Math.PI / 2 + (stack / (this.stacks * 2)) * Math.PI;

            for (let slice = 0; slice <= this.slices; slice++) {
                const theta = (slice / this.slices) * 2 * Math.PI;

                const x = Math.cos(phi) * Math.cos(theta);
                const y = Math.sin(phi);
                const z = Math.cos(phi) * Math.sin(theta);

                this.vertices.push(x, y, z);
                this.normals.push(x * normalDir, y * normalDir, z * normalDir);
                this.texCoords.push(slice / this.slices, 1 - stack / (this.stacks * 2));
            }
        }

        // Indices
        for (let stack = 0; stack < this.stacks * 2; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = stack * (this.slices + 1) + slice;
                const second = first + this.slices + 1;

                if (this.inverted) {
                    this.indices.push(first, second, first + 1);
                    this.indices.push(second, second + 1, first + 1);
                } else {
                    this.indices.push(first, first + 1, second);
                    this.indices.push(second, first + 1, second + 1);
                }
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
