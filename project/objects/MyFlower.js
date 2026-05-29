import { CGFobject, CGFappearance } from '../../lib/CGF.js';

export class MyFlower extends CGFobject {
    constructor(scene, options = {}) {
        super(scene);

        this.numPetals   = options.numPetals   ?? 6;
        this.petalSize   = options.petalSize   ?? 0.15;
        this.petalColor  = options.petalColor  ?? [1.0, 0.2, 0.2];
        this.centerColor = options.centerColor ?? [1.0, 1.0, 0.0];
        this.stemHeight  = options.stemHeight  ?? 0.4;
        this.scale       = options.scale       ?? 1.0;

        this.initBuffers();
        this.initMaterials();
    }

    /**
     * Tessellate one petal using two cubic Bézier curves (left/right outlines).
     * Produces two sets of vertices — top face (normal +Y) and bottom face
     * (normal -Y) — so lighting responds correctly from both sides.
     */
    _tessellatePetal(length, halfWidth, baseHalfWidth, segs) {
        const cp1x  = length * 0.30;
        const cp2x  = length * 0.85;
        const cp1Lz = -halfWidth * 1.1,  cp1Rz = halfWidth * 1.1;
        const cp2Lz = -halfWidth * 0.2,  cp2Rz = halfWidth * 0.2;
        const tipX  = length;
        const baseLz = -baseHalfWidth,   baseRz = baseHalfWidth;

        // Sample both Bézier curves
        const leftPts = [], rightPts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs, mt = 1 - t;
            const mt2 = mt*mt, mt3 = mt2*mt, t2 = t*t, t3 = t2*t;

            leftPts.push([
                mt3*0 + 3*mt2*t*cp1x + 3*mt*t2*cp2x + t3*tipX,
                mt3*baseLz + 3*mt2*t*cp1Lz + 3*mt*t2*cp2Lz
            ]);
            rightPts.push([
                mt3*0 + 3*mt2*t*cp1x + 3*mt*t2*cp2x + t3*tipX,
                mt3*baseRz + 3*mt2*t*cp1Rz + 3*mt*t2*cp2Rz
            ]);
        }

        const verts = [], norms = [], uvs = [], idxs = [];

        // ── TOP face: normal (0, +1, 0) ──────────────────────────────────────
        const topBase = 0;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const [lx, lz] = leftPts[i];
            const [rx, rz] = rightPts[i];
            verts.push(lx, 0, lz,  rx, 0, rz);
            norms.push(0, 1, 0,    0, 1, 0);
            uvs.push(0, t,         1, t);
        }
        for (let i = 0; i < segs; i++) {
            const a = topBase + i*2, b = a+1, c = a+2, d = a+3;
            idxs.push(a, b, c,  b, d, c);
        }

        // ── BOTTOM face: normal (0, -1, 0) ───────────────────────────────────
        // Duplicate vertices with flipped normal; wind triangles in reverse
        const botBase = verts.length / 3;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const [lx, lz] = leftPts[i];
            const [rx, rz] = rightPts[i];
            verts.push(lx, 0, lz,  rx, 0, rz);
            norms.push(0, -1, 0,   0, -1, 0);
            uvs.push(0, t,         1, t);
        }
        for (let i = 0; i < segs; i++) {
            const a = botBase + i*2, b = a+1, c = a+2, d = a+3;
            idxs.push(c, b, a,  c, d, b);   // reversed winding
        }

        return { verts, norms, uvs, idxs };
    }

    initBuffers() {
        const s  = this.scale;
        const sh = this.stemHeight * s;
        const sw = 0.04 * s;

        const petalLength = this.petalSize * 2.2 * s;
        const petalWidth  = this.petalSize * 0.55 * s;
        const petalBaseW  = this.petalSize * 0.18 * s;
        const petalSegs   = 14;

        // ── STEM ──────────────────────────────────────────────────────────────
        // Front face (+Z normal) and back face (-Z normal), each with correct normals
        this.stemObject = new CGFobject(this.scene);
        this.stemObject.vertices = [
            // front face
            -sw, 0,  0,   sw, 0,  0,   -sw, sh, 0,   sw, sh, 0,
            // back face (same positions, different normals)
            -sw, 0,  0,   sw, 0,  0,   -sw, sh, 0,   sw, sh, 0,
        ];
        this.stemObject.normals = [
            0, 0,  1,  0, 0,  1,  0, 0,  1,  0, 0,  1,
            0, 0, -1,  0, 0, -1,  0, 0, -1,  0, 0, -1,
        ];
        this.stemObject.texCoords = [
            0, 1,  1, 1,  0, 0,  1, 0,
            0, 1,  1, 1,  0, 0,  1, 0,
        ];
        this.stemObject.indices = [
            0, 1, 2,  1, 3, 2,   // front
            6, 5, 4,  6, 7, 5,   // back (reversed winding)
        ];
        this.stemObject.primitiveType = this.scene.gl.TRIANGLES;
        this.stemObject.initGLBuffers();

        // ── PETALS ────────────────────────────────────────────────────────────
        const allVerts = [], allNorms = [], allUVs = [], allIdxs = [];
        const angleStep = (Math.PI * 2) / this.numPetals;

        for (let p = 0; p < this.numPetals; p++) {
            const angle = p * angleStep;
            const ca = Math.cos(angle), sa = Math.sin(angle);

            const { verts, norms, uvs, idxs } =
                this._tessellatePetal(petalLength, petalWidth, petalBaseW, petalSegs);

            const offset = allVerts.length / 3;

            for (let i = 0; i < verts.length; i += 3) {
                const vx = verts[i], vz = verts[i + 2];
                allVerts.push(ca*vx - sa*vz,  0,  sa*vx + ca*vz);

                // Rotate normals too (only XZ components matter here)
                const nx = norms[i], ny = norms[i+1], nz = norms[i+2];
                allNorms.push(ca*nx - sa*nz,  ny,  sa*nx + ca*nz);
            }
            for (let i = 0; i < uvs.length; i += 2) allUVs.push(uvs[i], uvs[i+1]);
            for (const idx of idxs) allIdxs.push(idx + offset);
        }

        this.petalsObject = new CGFobject(this.scene);
        this.petalsObject.vertices  = allVerts;
        this.petalsObject.normals   = allNorms;
        this.petalsObject.texCoords = allUVs;
        this.petalsObject.indices   = allIdxs;
        this.petalsObject.primitiveType = this.scene.gl.TRIANGLES;
        this.petalsObject.initGLBuffers();

        // ── CENTRE DISC ───────────────────────────────────────────────────────
        const discR = petalBaseW * 1.5, discSegs = 16;

        const dVerts = [], dNorms = [], dUVs = [], dIdxs = [];

        // Top face
        dVerts.push(0, 0, 0);  dNorms.push(0, 1, 0);  dUVs.push(0.5, 0.5);
        for (let i = 0; i <= discSegs; i++) {
            const a = (i / discSegs) * Math.PI * 2;
            const cx = Math.cos(a) * discR, cz = Math.sin(a) * discR;
            dVerts.push(cx, 0, cz);
            dNorms.push(0, 1, 0);
            dUVs.push(0.5 + Math.cos(a)*0.5, 0.5 + Math.sin(a)*0.5);
            if (i > 0) {
                const ci = dVerts.length / 3 - 1;
                dIdxs.push(0, ci-1, ci);
            }
        }

        // Bottom face (duplicate verts, flipped normals, reversed winding)
        const botCenter = dVerts.length / 3;
        dVerts.push(0, 0, 0);  dNorms.push(0, -1, 0);  dUVs.push(0.5, 0.5);
        for (let i = 0; i <= discSegs; i++) {
            const a = (i / discSegs) * Math.PI * 2;
            const cx = Math.cos(a) * discR, cz = Math.sin(a) * discR;
            dVerts.push(cx, 0, cz);
            dNorms.push(0, -1, 0);
            dUVs.push(0.5 + Math.cos(a)*0.5, 0.5 + Math.sin(a)*0.5);
            if (i > 0) {
                const ci = dVerts.length / 3 - 1;
                dIdxs.push(botCenter, ci, ci-1);   // reversed
            }
        }

        this.discObject = new CGFobject(this.scene);
        this.discObject.vertices  = dVerts;
        this.discObject.normals   = dNorms;
        this.discObject.texCoords = dUVs;
        this.discObject.indices   = dIdxs;
        this.discObject.primitiveType = this.scene.gl.TRIANGLES;
        this.discObject.initGLBuffers();
    }

    initMaterials() {
        this.stemMat = new CGFappearance(this.scene);
        this.stemMat.setAmbient(0.0, 0.45, 0.0, 1);
        this.stemMat.setDiffuse(0.0, 0.65, 0.0, 1);
        this.stemMat.setSpecular(0.05, 0.15, 0.05, 1);
        this.stemMat.setShininess(10);

        this.petalMat = new CGFappearance(this.scene);
        this.petalMat.setAmbient(...this.petalColor, 1);
        this.petalMat.setDiffuse(...this.petalColor, 1);
        this.petalMat.setSpecular(0.2, 0.2, 0.2, 1);
        this.petalMat.setShininess(20);

        this.centerMat = new CGFappearance(this.scene);
        this.centerMat.setAmbient(...this.centerColor, 1);
        this.centerMat.setDiffuse(...this.centerColor, 1);
        this.centerMat.setSpecular(0.15, 0.15, 0.0, 1);
        this.centerMat.setShininess(10);
    }

    display(tilt = 0, tiltDir = 0) {
        const sh = this.stemHeight * this.scale;

        this.stemMat.apply();
        this.stemObject.display();

        this.scene.pushMatrix();
        this.scene.translate(0, sh, 0);
        this.scene.rotate( tiltDir, 0, 1, 0);
        this.scene.rotate( tilt,    0, 0, 1);
        this.scene.rotate(-tiltDir, 0, 1, 0);

        this.petalMat.apply();
        this.petalsObject.display();

        this.centerMat.apply();
        this.discObject.display();

        this.scene.popMatrix();
    }
}