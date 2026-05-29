import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyTree extends CGFobject {
    constructor(scene, trunkRadius = 0.3, trunkHeight = 4, canopyRadius = 2.5, canopyHeight = 5) {
        super(scene);

        this.trunkRadius = trunkRadius;
        this.trunkHeight = trunkHeight;
        this.canopyRadius = canopyRadius;
        this.canopyHeight = canopyHeight;

        this.initMaterials();
        this.initBuffers();
    }

    initMaterials() {
        // Load external textures
        const barkTexture = new CGFtexture(this.scene, 'imgs/tree_bark.png');
        const leafTexture = new CGFtexture(this.scene, 'imgs/pngtree_leaves.png');

        // Trunk material (brown bark)
        this.trunkMaterial = new CGFappearance(this.scene);
        this.trunkMaterial.setAmbient(0.3, 0.2, 0.1, 1);
        this.trunkMaterial.setDiffuse(0.6, 0.4, 0.2, 1);
        this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.trunkMaterial.setShininess(5);
        this.trunkMaterial.setTexture(barkTexture);
        this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Dense canopy material using original leaf texture (opaque, good coverage)
        this.canopyMaterial = new CGFappearance(this.scene);
        this.canopyMaterial.setAmbient(0.2, 0.35, 0.1, 1);
        this.canopyMaterial.setDiffuse(0.35, 0.6, 0.15, 1);
        this.canopyMaterial.setSpecular(0.05, 0.1, 0.05, 1);
        this.canopyMaterial.setShininess(8);
        this.canopyMaterial.setTexture(leafTexture);
        this.canopyMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Lighter outer canopy material for variation
        this.outerCanopyMaterial = new CGFappearance(this.scene);
        this.outerCanopyMaterial.setAmbient(0.25, 0.4, 0.12, 1);
        this.outerCanopyMaterial.setDiffuse(0.4, 0.65, 0.2, 1);
        this.outerCanopyMaterial.setSpecular(0.05, 0.08, 0.04, 1);
        this.outerCanopyMaterial.setShininess(6);
        this.outerCanopyMaterial.setTexture(leafTexture);
        this.outerCanopyMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    initBuffers() {
        // Create trunk (cylinder)
        this.trunkVertices = [];
        this.trunkIndices = [];
        this.trunkNormals = [];
        this.trunkTexCoords = [];

        const trunkSlices = 24;

        // Bottom circle
        for (let i = 0; i < trunkSlices; i++) {
            const angle = (i / trunkSlices) * Math.PI * 2;
            const x = Math.cos(angle) * this.trunkRadius;
            const z = Math.sin(angle) * this.trunkRadius;
            this.trunkVertices.push(x, 0, z);
            this.trunkNormals.push(Math.cos(angle), 0, Math.sin(angle));
            this.trunkTexCoords.push(i / trunkSlices, 0);
        }

        // Top circle
        for (let i = 0; i < trunkSlices; i++) {
            const angle = (i / trunkSlices) * Math.PI * 2;
            const x = Math.cos(angle) * this.trunkRadius * 0.7;
            const z = Math.sin(angle) * this.trunkRadius * 0.7;
            const variation = Math.sin(i * 0.5) * 0.1;
            this.trunkVertices.push(x + variation * 0.1, this.trunkHeight, z);
            this.trunkNormals.push(Math.cos(angle), 0, Math.sin(angle));
            this.trunkTexCoords.push(i / trunkSlices, 1);
        }

        // Side faces
        for (let i = 0; i < trunkSlices; i++) {
            const next = (i + 1) % trunkSlices;
            this.trunkIndices.push(i, next, i + trunkSlices);
            this.trunkIndices.push(next, next + trunkSlices, i + trunkSlices);
        }

        this.trunkObject = new CGFobject(this.scene);
        this.trunkObject.vertices = this.trunkVertices;
        this.trunkObject.indices = this.trunkIndices;
        this.trunkObject.normals = this.trunkNormals;
        this.trunkObject.texCoords = this.trunkTexCoords;
        this.trunkObject.primitiveType = this.scene.gl.TRIANGLES;
        this.trunkObject.initGLBuffers();

        // Create leaf clusters
        this.leafClusters = [];
        this.generateLeafClusters();

        // Create X-billboard geometry: three perpendicular quads
        this.createCrossedQuad();
    }

    /**
     * Create a crossed quad (X-billboard): three intersecting planes
     * sharing the same center. This gives volume from all viewing angles.
     */
    createCrossedQuad() {
        const verts = [];
        const inds = [];
        const norms = [];
        const texs = [];

        // Quad 1: normal along Z
        verts.push(-0.5, -0.5, 0,   0.5, -0.5, 0,   0.5, 0.5, 0,   -0.5, 0.5, 0);
        norms.push(0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1);
        texs.push(0, 1,  1, 1,  1, 0,  0, 0);
        inds.push(0, 1, 2,  0, 2, 3);
        inds.push(2, 1, 0,  3, 2, 0);

        // Quad 2: normal along X (rotated 90°)
        verts.push(0, -0.5, -0.5,   0, -0.5, 0.5,   0, 0.5, 0.5,   0, 0.5, -0.5);
        norms.push(1, 0, 0,  1, 0, 0,  1, 0, 0,  1, 0, 0);
        texs.push(0, 1,  1, 1,  1, 0,  0, 0);
        inds.push(4, 5, 6,  4, 6, 7);
        inds.push(6, 5, 4,  7, 6, 4);

        // Quad 3: rotated 45° for extra fill
        const s45 = Math.sin(Math.PI / 4) * 0.5;
        const c45 = Math.cos(Math.PI / 4) * 0.5;
        verts.push(-c45, -0.5, -s45,   c45, -0.5, s45,   c45, 0.5, s45,   -c45, 0.5, -s45);
        norms.push(s45, 0, -c45,  s45, 0, -c45,  s45, 0, -c45,  s45, 0, -c45);
        texs.push(0, 1,  1, 1,  1, 0,  0, 0);
        inds.push(8, 9, 10,  8, 10, 11);
        inds.push(10, 9, 8,  11, 10, 8);

        this.crossedQuad = new CGFobject(this.scene);
        this.crossedQuad.vertices = verts;
        this.crossedQuad.indices = inds;
        this.crossedQuad.normals = norms;
        this.crossedQuad.texCoords = texs;
        this.crossedQuad.primitiveType = this.scene.gl.TRIANGLES;
        this.crossedQuad.initGLBuffers();
    }

    /**
     * Generate leaf cluster positions with a dense, overlapping canopy.
     * Many large clusters packed tightly create a full, lush tree crown.
     */
    generateLeafClusters() {
        // Inner dense layer — lots of large overlapping clusters
        const numInner = 55;
        for (let i = 0; i < numInner; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = Math.pow(Math.random(), 0.5) * this.canopyRadius * 0.7;

            const x = r * Math.sin(phi) * Math.cos(theta);
            const z = r * Math.sin(phi) * Math.sin(theta);
            let y = r * Math.cos(phi) * 0.7;
            y += this.canopyHeight * 0.2;

            const rotY = Math.random() * Math.PI;
            const scale = 2.0 + Math.random() * 1.2;

            this.leafClusters.push({ x, y, z, rotY, scale, isInner: true });
        }

        // Outer shell — medium clusters for natural silhouette
        const numOuter = 35;
        for (let i = 0; i < numOuter; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = this.canopyRadius * (0.5 + Math.random() * 0.5);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const z = r * Math.sin(phi) * Math.sin(theta);
            let y = r * Math.cos(phi) * 0.65;
            y += this.canopyHeight * 0.15;

            const rotY = Math.random() * Math.PI;
            const scale = 1.5 + Math.random() * 1.0;

            this.leafClusters.push({ x, y, z, rotY, scale, isInner: false });
        }
    }

    display() {
        // Draw trunk (opaque)
        this.trunkMaterial.apply();
        this.trunkObject.display();

        // Draw leaf canopy — fully opaque, no alpha blending needed
        this.scene.pushMatrix();
        this.scene.translate(0, this.trunkHeight, 0);

        for (let cluster of this.leafClusters) {
            // Use darker material for inner clusters, lighter for outer
            if (cluster.isInner) {
                this.canopyMaterial.apply();
            } else {
                this.outerCanopyMaterial.apply();
            }

            this.scene.pushMatrix();
            this.scene.translate(cluster.x, cluster.y, cluster.z);
            this.scene.rotate(cluster.rotY, 0, 1, 0);
            this.scene.scale(cluster.scale, cluster.scale, cluster.scale);
            this.crossedQuad.display();
            this.scene.popMatrix();
        }

        this.scene.popMatrix();
    }
}
