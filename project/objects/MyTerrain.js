import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyTerrain extends CGFobject {
    constructor(scene, size = 120, divisions = 100) {
        super(scene);

        this.size = size;
        this.divisions = divisions;

        this.initMaterials();
        this.initBuffers();
    }

    getHeight(x, z) {
        return (
            Math.sin(x * 0.06) * Math.cos(z * 0.06) * 1.2 +
            Math.sin((x + z) * 0.03) * 0.8
        );
    }

    createGroundTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
    
        const ctx = canvas.getContext('2d');
    
        ctx.fillStyle = '#6f8f3a';
        ctx.fillRect(0, 0, 512, 512);
    
        for (let i = 0; i < 80; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 512;
            const r = Math.random() * 35 + 15;
    
            ctx.fillStyle = 'rgba(170, 145, 85, 0.22)';
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    
        for (let i = 0; i < 60; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 512;
            const r = Math.random() * 28 + 10;
    
            ctx.fillStyle = 'rgba(70, 105, 35, 0.18)';
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    
        for (let i = 0; i < 3000; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 512;
            const r = Math.random() * 3 + 1;
    
            const colors = [
                '#7fa043',
                '#5f7f32',
                '#9b8a55',
                '#b19a65',
                '#4f6b2a',
                '#8f7a42'
            ];
    
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    
        return new CGFtexture(this.scene, canvas.toDataURL());
    }

    initMaterials() {
        this.groundMaterial = new CGFappearance(this.scene);
        this.groundMaterial.setAmbient(0.6, 0.6, 0.6, 1);
        this.groundMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.groundMaterial.setSpecular(0.05, 0.05, 0.05, 1);
        this.groundMaterial.setShininess(5);

        this.groundTexture = this.createGroundTexture();
        this.groundMaterial.setTexture(this.groundTexture);
        this.groundMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const step = this.size / this.divisions;
        const half = this.size / 2;

        for (let row = 0; row <= this.divisions; row++) {
            for (let col = 0; col <= this.divisions; col++) {
                const x = -half + col * step;
                const z = -half + row * step;
                const y = this.getHeight(x, z);

                this.vertices.push(x, y, z);
                this.normals.push(0, 1, 0);

                this.texCoords.push(col / 10, row / 10);
            }
        }

        for (let row = 0; row < this.divisions; row++) {
            for (let col = 0; col < this.divisions; col++) {
                const a = row * (this.divisions + 1) + col;
                const b = a + 1;
                const c = a + this.divisions + 1;
                const d = c + 1;

                this.indices.push(a, b, c);
                this.indices.push(b, d, c);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.groundMaterial.apply();
        super.display();
    }
}