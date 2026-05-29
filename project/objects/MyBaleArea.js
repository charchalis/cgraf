import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyBaleArea extends CGFobject {
    constructor(scene, radius = 6.0, segments = 40) {
        super(scene);
        this.radius = radius;
        this.segments = segments;
        this.active = false;
        this.initMaterials();
        this.initBuffers();
    }

    initMaterials() {
        this.baseMat = new CGFappearance(this.scene);
        this.baseMat.setAmbient(0.55, 0.5, 0.4, 1);
        this.baseMat.setDiffuse(0.8, 0.75, 0.6, 1);
        this.baseMat.setSpecular(0.05, 0.05, 0.04, 1);
        this.baseMat.setShininess(6);
        this.baseMat.setTexture(this.createBaleTexture(false));
        this.baseMat.setTextureWrap('REPEAT', 'REPEAT');

        this.activeMat = new CGFappearance(this.scene);
        this.activeMat.setAmbient(0.45, 0.4, 0.3, 1);
        this.activeMat.setDiffuse(0.65, 0.6, 0.45, 1);
        this.activeMat.setSpecular(0.03, 0.03, 0.03, 1);
        this.activeMat.setShininess(4);
        this.activeMat.setTexture(this.createBaleTexture(true));
        this.activeMat.setTextureWrap('REPEAT', 'REPEAT');
    }

    createBaleTexture(disturbed) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = disturbed ? '#b59a6c' : '#cbb07a';
        ctx.fillRect(0, 0, 256, 256);

        for (let i = 0; i < 1200; i++) {
            const x = Math.random() * 256;
            const y = Math.random() * 256;
            const len = 6 + Math.random() * 8;
            ctx.strokeStyle = disturbed ? 'rgba(110,85,55,0.35)' : 'rgba(140,110,70,0.3)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + len, y + Math.random() * 2 - 1);
            ctx.stroke();
        }

        if (disturbed) {
            ctx.fillStyle = 'rgba(80,60,40,0.15)';
            for (let i = 0; i < 120; i++) {
                const x = Math.random() * 256;
                const y = Math.random() * 256;
                ctx.beginPath();
                ctx.arc(x, y, 3 + Math.random() * 8, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        return new CGFtexture(this.scene, c.toDataURL());
    }

    setActive(active) {
        this.active = active;
    }

    initBuffers() {
        this.vertices = [0, 0, 0];
        this.normals = [0, 1, 0];
        this.texCoords = [0.5, 0.5];
        this.indices = [];

        for (let i = 0; i <= this.segments; i++) {
            const t = (i / this.segments) * Math.PI * 2;
            const x = Math.cos(t) * this.radius;
            const z = Math.sin(t) * this.radius;
            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0);
            this.texCoords.push(0.5 + x / (2 * this.radius), 0.5 + z / (2 * this.radius));
        }

        for (let i = 1; i <= this.segments; i++) {
            this.indices.push(0, i, i + 1);
        }

        // Add back-face triangles so the full circle is visible from below.
        for (let i = 1; i <= this.segments; i++) {
            this.indices.push(0, i + 1, i);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        if (this.active) {
            this.activeMat.apply();
        } else {
            this.baseMat.apply();
        }
        super.display();
    }
}
