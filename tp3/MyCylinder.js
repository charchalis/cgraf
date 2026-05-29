import { CGFobject } from '../lib/CGF.js';

export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);

        this.slices = slices;
        this.stacks = stacks;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const angStep = 2 * Math.PI / this.slices;
        const zStep = 1.0 / this.stacks;

        for (let j = 0; j <= this.stacks; j++) {
            const z = j * zStep;

            for (let i = 0; i <= this.slices; i++) {
                const ang = i * angStep;
                const x = Math.cos(ang);
                const y = Math.sin(ang);

                this.vertices.push(x, y, z);
                this.normals.push(x, y, 0);
                this.texCoords.push(i / this.slices, j / this.stacks);
            }
        }

        for (let j = 0; j < this.stacks; j++) {
            for (let i = 0; i < this.slices; i++) {
                const current = j * (this.slices + 1) + i;
                const next = current + 1;
                const currentNext = current + (this.slices + 1);
                const nextNext = currentNext + 1;

                this.indices.push(
                    current, next, currentNext,
                    next, nextNext, currentNext
                );
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity);
        this.stacks = 1 + Math.round(19 * complexity);

        this.initBuffers();
        this.initNormalVizBuffers();
    }
}