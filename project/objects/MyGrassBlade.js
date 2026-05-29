import { CGFobject } from '../../lib/CGF.js';

export class MyGrassBlade extends CGFobject {
    constructor(scene, dead = false) {
        super(scene);
        this.dead = dead;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const segments = 5;
        const baseWidth = this.dead ? 0.06 : 0.08;
        const height = this.dead
            ? 0.3 + Math.random() * 0.3    // shorter when dead
            : 0.6 + Math.random() * 0.6;
        const lean = this.dead
            ? 0.5 + Math.random() * 0.4    // droopier when dead
            : 0.3 + Math.random() * 0.3;
        const leanDir = Math.random() * Math.PI * 2;

        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const width = baseWidth * (1 - t);
            const curve = lean * t * t;
            const cx = Math.cos(leanDir) * curve;
            const cz = Math.sin(leanDir) * curve;
            const y = height * t;

            this.vertices.push(cx - width, y, cz);
            this.vertices.push(cx + width, y, cz);
            this.normals.push(0, 0, 1,  0, 0, 1);
            this.texCoords.push(0, 1 - t,  1, 1 - t);
        }

        for (let i = 0; i < segments; i++) {
            const bl = i * 2;
            const br = i * 2 + 1;
            const tl = i * 2 + 2;
            const tr = i * 2 + 3;
            this.indices.push(bl, br, tl);
            this.indices.push(br, tr, tl);
            this.indices.push(tl, br, bl);
            this.indices.push(tl, tr, br);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        super.display();
    }
}