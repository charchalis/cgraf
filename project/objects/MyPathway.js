import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyPathway extends CGFobject {
    constructor(scene, terrain, pathWidth = 3, segmentsPerCurve = 20) {
        super(scene);

        this.terrain = terrain;
        this.pathWidth = pathWidth;
        this.segmentsPerCurve = segmentsPerCurve;

        this.initMaterials();
        this.initBuffers();
    }

    /**
     * Generates a smooth curved pathway through the terrain
     * Creates a figure-8 loop pattern typical of wagon trails
     */
    getPathPoint(t) {
        // t ranges from 0 to 1
        // Create a figure-8 pattern
        const angle = t * Math.PI * 2;
        const x = 30 * Math.sin(angle);
        const z = 30 * Math.cos(angle) * Math.sin(angle);
        const y = this.terrain.getHeight(x, z);
        return [x, y, z];
    }

    createPathwayTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;

        const ctx = canvas.getContext('2d');

        // Base dirt color
        ctx.fillStyle = '#8B7355';
        ctx.fillRect(0, 0, 512, 512);

        // Add weathered dirt appearance
        for (let i = 0; i < 2000; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 512;
            const r = Math.random() * 4 + 1;

            const colors = [
                '#9B8B6B',
                '#7B6B45',
                '#A59B7B',
                '#6B5B35',
                '#8B7B5B'
            ];

            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Add wheel ruts/tracks
        for (let i = 0; i < 15; i++) {
            const startX = Math.random() * 512;
            const startY = Math.random() * 100;
            const length = Math.random() * 200 + 100;
            const depth = Math.random() * 2 + 1;

            ctx.strokeStyle = 'rgba(50, 40, 20, 0.3)';
            ctx.lineWidth = depth;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(startX + (Math.random() - 0.5) * 50, startY + length);
            ctx.stroke();
        }

        return new CGFtexture(this.scene, canvas.toDataURL());
    }

    initMaterials() {
        this.pathMaterial = new CGFappearance(this.scene);
        this.pathMaterial.setAmbient(0.5, 0.45, 0.35, 1);
        this.pathMaterial.setDiffuse(0.8, 0.75, 0.6, 1);
        this.pathMaterial.setSpecular(0.02, 0.02, 0.01, 1);
        this.pathMaterial.setShininess(3);

        const pathTexture = this.createPathwayTexture();
        this.pathMaterial.setTexture(pathTexture);
        this.pathMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const totalSegments = 100;

        // Generate path centerline points
        const pathPoints = [];
        for (let i = 0; i < totalSegments; i++) {
            const t = i / totalSegments;
            pathPoints.push(this.getPathPoint(t));
        }

        // For each point on centerline, create a width-wise strip
        for (let i = 0; i < pathPoints.length; i++) {
            const current = pathPoints[i];
            const next = i < pathPoints.length - 1 ? pathPoints[i + 1] : pathPoints[0];

            // Direction along path
            const dx = next[0] - current[0];
            const dz = next[2] - current[2];
            const pathLen = Math.sqrt(dx * dx + dz * dz);

            // Perpendicular direction (right side when looking forward)
            const perpX = pathLen > 0 ? -dz / pathLen : 0;
            const perpZ = pathLen > 0 ? dx / pathLen : 0;

            // Create vertices on both sides of the path
            for (let w = -1; w <= 1; w += 0.5) {
                const offsetDist = this.pathWidth * w;
                const x = current[0] + perpX * offsetDist;
                const z = current[2] + perpZ * offsetDist;
                const y = this.terrain.getHeight(x, z) + 0.05; // Slight offset to prevent z-fighting

                this.vertices.push(x, y, z);
                this.normals.push(0, 1, 0); // All normals point up
                this.texCoords.push(i / totalSegments, (w + 1) / 2);
            }
        }

        // Create indices for the path strip
        const verticesPerSegment = 5; // 5 vertices across (-1, -0.5, 0, 0.5, 1)
        for (let i = 0; i < totalSegments - 1; i++) {
            for (let w = 0; w < verticesPerSegment - 1; w++) {
                const a = i * verticesPerSegment + w;
                const b = a + 1;
                const c = a + verticesPerSegment;
                const d = c + 1;

                this.indices.push(a, c, b);
                this.indices.push(b, c, d);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.pathMaterial.apply();
        super.display();
    }
}
