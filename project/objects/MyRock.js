import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyRock extends CGFobject {
    constructor(scene, radius = 1, slices = 12, stacks = 8, variation = Math.random()) {
        super(scene);

        this.radius = radius;
        this.slices = slices;
        this.stacks = stacks;
        this.variation = variation;

        this.initMaterials();
        this.initBuffers();
    }

    initMaterials() {
        const c = 0.35 + this.variation * 0.25;

        this.appearance = new CGFappearance(this.scene);
        this.appearance.setAmbient(0.25, 0.25, 0.25, 1);
        this.appearance.setDiffuse(c, c, c, 1);
        this.appearance.setSpecular(0.08, 0.08, 0.08, 1);
        this.appearance.setShininess(8);

        this.texture = this.createRockTexture();
        this.appearance.setTexture(this.texture);
        this.appearance.setTextureWrap('REPEAT', 'REPEAT');
    }

    createRockTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;

        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#555555';
        ctx.fillRect(0, 0, 256, 256);

        for (let i = 0; i < 900; i++) {
            const x = Math.random() * 256;
            const y = Math.random() * 256;
            const r = Math.random() * 3 + 1;

            const colors = ['#444444', '#666666', '#777777', '#3a3a3a', '#888888'];
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        return new CGFtexture(this.scene, canvas.toDataURL());
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        for (let stack = 0; stack <= this.stacks; stack++) {
            const phi = Math.PI * stack / this.stacks;

            for (let slice = 0; slice <= this.slices; slice++) {
                const theta = 2 * Math.PI * slice / this.slices;
                const perturb = 0.75 + Math.random() * 0.45;

                const x = this.radius * perturb * Math.sin(phi) * Math.cos(theta);
                const y = this.radius * perturb * Math.cos(phi) * 0.65;
                const z = this.radius * perturb * Math.sin(phi) * Math.sin(theta);

                this.vertices.push(x, y, z);

                const length = Math.sqrt(x * x + y * y + z * z);

                if (length === 0) {
                    this.normals.push(0, 1, 0);
                } else {
                    this.normals.push(x / length, y / length, z / length);
                }

                this.texCoords.push(slice / this.slices, stack / this.stacks);
            }
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const a = stack * (this.slices + 1) + slice;
                const b = a + 1;
                const c = a + this.slices + 1;
                const d = c + 1;

                this.indices.push(a, b, c);
                this.indices.push(b, d, c);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.appearance.apply();
        super.display();
    }
}