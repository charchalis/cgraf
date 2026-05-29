import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyBarn extends CGFobject {
    constructor(scene, width = 14, height = 8, depth = 18) {
        super(scene);
        this.w = width;
        this.h = height;
        this.d = depth;
        this.roofPeak = height * 1.45;
        this.roofMid = height * 1.15;
        this.overhang = 1.2;
        this.initMaterials();
        this.buildGeometry();
    }

    createWoodTexture(baseR, baseG, baseB, plankH = 16) {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
        ctx.fillRect(0, 0, 256, 256);
        for (let y = 0; y < 256; y += plankH) {
            ctx.strokeStyle = `rgba(0,0,0,0.25)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
            const pr = baseR + (Math.random() - 0.5) * 30;
            const pg = baseG + (Math.random() - 0.5) * 20;
            const pb = baseB + (Math.random() - 0.5) * 15;
            ctx.fillStyle = `rgba(${Math.floor(pr)},${Math.floor(pg)},${Math.floor(pb)},0.3)`;
            ctx.fillRect(0, y + 1, 256, plankH - 2);
        }
        for (let i = 0; i < 600; i++) {
            const x = Math.random() * 256, y = Math.random() * 256;
            ctx.fillStyle = `rgba(${baseR - 30},${baseG - 20},${baseB - 10},${0.05 + Math.random() * 0.1})`;
            ctx.fillRect(x, y, Math.random() * 8 + 1, 1);
        }
        for (let i = 0; i < 8; i++) {
            const kx = Math.random() * 256, ky = Math.random() * 256;
            ctx.fillStyle = `rgba(${baseR - 40},${baseG - 30},${baseB - 20},0.3)`;
            ctx.beginPath(); ctx.arc(kx, ky, 3 + Math.random() * 4, 0, Math.PI * 2); ctx.fill();
        }
        return new CGFtexture(this.scene, c.toDataURL());
    }

    createRoofTexture() {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#3a3028';
        ctx.fillRect(0, 0, 256, 256);
        const shingleH = 12;
        for (let row = 0; row < 256 / shingleH; row++) {
            const offset = (row % 2) * 20;
            for (let x = -20 + offset; x < 256; x += 40) {
                const g = 40 + Math.random() * 30;
                ctx.fillStyle = `rgb(${g + 15},${g + 5},${g})`;
                ctx.fillRect(x + 1, row * shingleH + 1, 38, shingleH - 2);
                ctx.strokeStyle = 'rgba(0,0,0,0.2)';
                ctx.strokeRect(x, row * shingleH, 40, shingleH);
            }
        }
        return new CGFtexture(this.scene, c.toDataURL());
    }

    createDoorTexture() {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = '#6b3e25';
        ctx.fillRect(0, 0, 256, 256);

        for (let x = 0; x < 256; x += 22) {
            ctx.fillStyle = `rgba(120,70,40,0.5)`;
            ctx.fillRect(x, 0, 20, 256);
            ctx.strokeStyle = 'rgba(30,15,8,0.4)';
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 256);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(220,200,170,0.7)';
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, 236, 236);

        ctx.strokeStyle = 'rgba(230,220,190,0.6)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(20, 230);
        ctx.lineTo(236, 20);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(20, 20);
        ctx.lineTo(236, 236);
        ctx.stroke();

        return new CGFtexture(this.scene, c.toDataURL());
    }

    createWindowTexture() {
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');

        ctx.fillStyle = '#2a3a50';
        ctx.fillRect(0, 0, 128, 128);

        ctx.fillStyle = 'rgba(180,200,220,0.35)';
        ctx.fillRect(10, 10, 108, 108);

        ctx.strokeStyle = 'rgba(240,240,240,0.85)';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, 116, 116);

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(64, 8);
        ctx.lineTo(64, 120);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(8, 64);
        ctx.lineTo(120, 64);
        ctx.stroke();

        return new CGFtexture(this.scene, c.toDataURL());
    }

    initMaterials() {
        const wallTex = this.createWoodTexture(150, 45, 35, 14);
        this.wallMat = new CGFappearance(this.scene);
        this.wallMat.setAmbient(0.35, 0.12, 0.08, 1);
        this.wallMat.setDiffuse(0.7, 0.22, 0.12, 1);
        this.wallMat.setSpecular(0.08, 0.05, 0.03, 1);
        this.wallMat.setShininess(5);
        this.wallMat.setTexture(wallTex);
        this.wallMat.setTextureWrap('REPEAT', 'REPEAT');

        const roofTex = this.createRoofTexture();
        this.roofMat = new CGFappearance(this.scene);
        this.roofMat.setAmbient(0.2, 0.18, 0.15, 1);
        this.roofMat.setDiffuse(0.35, 0.3, 0.25, 1);
        this.roofMat.setSpecular(0.05, 0.05, 0.05, 1);
        this.roofMat.setShininess(3);
        this.roofMat.setTexture(roofTex);
        this.roofMat.setTextureWrap('REPEAT', 'REPEAT');

        const doorTex = this.createDoorTexture();
        this.doorMat = new CGFappearance(this.scene);
        this.doorMat.setAmbient(0.25, 0.15, 0.1, 1);
        this.doorMat.setDiffuse(0.5, 0.3, 0.18, 1);
        this.doorMat.setSpecular(0.06, 0.04, 0.03, 1);
        this.doorMat.setShininess(4);
        this.doorMat.setTexture(doorTex);
        this.doorMat.setTextureWrap('REPEAT', 'REPEAT');

        const windowTex = this.createWindowTexture();
        this.windowMat = new CGFappearance(this.scene);
        this.windowMat.setAmbient(0.4, 0.45, 0.5, 1);
        this.windowMat.setDiffuse(0.8, 0.85, 0.9, 1);
        this.windowMat.setSpecular(0.2, 0.2, 0.25, 1);
        this.windowMat.setShininess(20);
        this.windowMat.setTexture(windowTex);
        this.windowMat.setTextureWrap('REPEAT', 'REPEAT');

        this.trimMat = new CGFappearance(this.scene);
        this.trimMat.setAmbient(0.8, 0.8, 0.75, 1);
        this.trimMat.setDiffuse(0.95, 0.93, 0.88, 1);
        this.trimMat.setSpecular(0.1, 0.1, 0.1, 1);
        this.trimMat.setShininess(8);
    }

    makeQuad(v0, v1, v2, v3, nx, ny, nz, tu, tv) {
        const obj = new CGFobject(this.scene);
        obj.vertices = [...v0, ...v1, ...v2, ...v3];
        obj.indices = [0,1,2, 0,2,3, 2,1,0, 3,2,0];
        obj.normals = [nx,ny,nz, nx,ny,nz, nx,ny,nz, nx,ny,nz];
        obj.texCoords = [0,tv, tu,tv, tu,0, 0,0];
        obj.primitiveType = this.scene.gl.TRIANGLES;
        obj.initGLBuffers();
        return obj;
    }

    makeTri(v0, v1, v2, nx, ny, nz) {
        const obj = new CGFobject(this.scene);
        obj.vertices = [...v0, ...v1, ...v2];
        obj.indices = [0,1,2, 2,1,0];
        obj.normals = [nx,ny,nz, nx,ny,nz, nx,ny,nz];
        obj.texCoords = [0,1, 0.5,0, 1,1];
        obj.primitiveType = this.scene.gl.TRIANGLES;
        obj.initGLBuffers();
        return obj;
    }

    buildGeometry() {
        const w2 = this.w / 2, d2 = this.d / 2;
        const h = this.h, rp = this.roofPeak, rm = this.roofMid;
        const ov = this.overhang;

        // WALLS
        this.wallFront = this.makeQuad([-w2,0,d2],[w2,0,d2],[w2,h,d2],[-w2,h,d2], 0,0,1, 3,2);
        this.wallBack = this.makeQuad([w2,0,-d2],[-w2,0,-d2],[-w2,h,-d2],[w2,h,-d2], 0,0,-1, 3,2);
        this.wallLeft = this.makeQuad([-w2,0,-d2],[-w2,0,d2],[-w2,h,d2],[-w2,h,-d2], -1,0,0, 4,2);
        this.wallRight = this.makeQuad([w2,0,d2],[w2,0,-d2],[w2,h,-d2],[w2,h,d2], 1,0,0, 4,2);

        // GABLE TRIANGLES (front & back, wall to roof mid)
        this.gableFront = this.makeTri([-w2,h,d2],[0,rp,d2],[w2,h,d2], 0,0,1);
        this.gableBack = this.makeTri([w2,h,-d2],[0,rp,-d2],[-w2,h,-d2], 0,0,-1);

        // GAMBREL ROOF (4 panels)
        const roofOverF = d2 + ov, roofOverB = -(d2 + ov);
        const w2ov = w2 + ov * 0.3;

        // Lower left roof
        this.roofLL = this.makeQuad(
            [-w2ov, h - 0.1, roofOverF], [-w2 * 0.35, rm, roofOverF],
            [-w2 * 0.35, rm, roofOverB], [-w2ov, h - 0.1, roofOverB],
            -0.6, 0.8, 0, 5, 2);
        // Lower right roof
        this.roofLR = this.makeQuad(
            [w2 * 0.35, rm, roofOverF], [w2ov, h - 0.1, roofOverF],
            [w2ov, h - 0.1, roofOverB], [w2 * 0.35, rm, roofOverB],
            0.6, 0.8, 0, 5, 2);
        // Upper left roof
        this.roofUL = this.makeQuad(
            [-w2 * 0.35, rm, roofOverF], [0, rp + 0.2, roofOverF],
            [0, rp + 0.2, roofOverB], [-w2 * 0.35, rm, roofOverB],
            -0.3, 0.95, 0, 4, 2);
        // Upper right roof
        this.roofUR = this.makeQuad(
            [0, rp + 0.2, roofOverF], [w2 * 0.35, rm, roofOverF],
            [w2 * 0.35, rm, roofOverB], [0, rp + 0.2, roofOverB],
            0.3, 0.95, 0, 4, 2);

        // BARN DOOR (front wall, centered)
        const dw = this.w * 0.32, dh = this.h * 0.82;
        this.doorQuad = this.makeQuad(
            [-dw, 0, d2 + 0.05], [dw, 0, d2 + 0.05],
            [dw, dh, d2 + 0.05], [-dw, dh, d2 + 0.05],
            0, 0, 1, 1.5, 2);

        // DOOR CROSS-BRACE (X pattern, two thin quads)
        this.buildDoorBraces(dw, dh, d2 + 0.08);

        // WINDOWS (small quads on side walls)
        const winW = 1.0, winH = 1.2, winY = this.h * 0.45;
        this.windowL1 = this.makeQuad(
            [-w2 - 0.03, winY, d2 * 0.4], [-w2 - 0.03, winY, d2 * 0.4 + winW],
            [-w2 - 0.03, winY + winH, d2 * 0.4 + winW], [-w2 - 0.03, winY + winH, d2 * 0.4],
            -1, 0, 0, 1, 1);
        this.windowL2 = this.makeQuad(
            [-w2 - 0.03, winY, -d2 * 0.4 - winW], [-w2 - 0.03, winY, -d2 * 0.4],
            [-w2 - 0.03, winY + winH, -d2 * 0.4], [-w2 - 0.03, winY + winH, -d2 * 0.4 - winW],
            -1, 0, 0, 1, 1);
        this.windowR1 = this.makeQuad(
            [w2 + 0.03, winY, d2 * 0.4 + winW], [w2 + 0.03, winY, d2 * 0.4],
            [w2 + 0.03, winY + winH, d2 * 0.4], [w2 + 0.03, winY + winH, d2 * 0.4 + winW],
            1, 0, 0, 1, 1);
        this.windowR2 = this.makeQuad(
            [w2 + 0.03, winY, -d2 * 0.4], [w2 + 0.03, winY, -d2 * 0.4 - winW],
            [w2 + 0.03, winY + winH, -d2 * 0.4 - winW], [w2 + 0.03, winY + winH, -d2 * 0.4],
            1, 0, 0, 1, 1);

        // FLOOR
        this.floor = this.makeQuad(
            [-w2, 0.02, d2], [w2, 0.02, d2],
            [w2, 0.02, -d2], [-w2, 0.02, -d2],
            0, 1, 0, 2, 3);
    }

    buildDoorBraces(dw, dh, z) {
        const t = 0.12; // brace thickness
        // Diagonal brace 1 (bottom-left to top-right)
        this.brace1 = new CGFobject(this.scene);
        this.brace1.vertices = [
            -dw, 0, z,  -dw + t, 0, z,
            dw, dh, z,  dw - t, dh, z
        ];
        this.brace1.indices = [0,1,2, 1,2,3, 2,1,0, 3,2,1];
        this.brace1.normals = [0,0,1, 0,0,1, 0,0,1, 0,0,1];
        this.brace1.texCoords = [0,1, 0.1,1, 1,0, 0.9,0];
        this.brace1.primitiveType = this.scene.gl.TRIANGLES;
        this.brace1.initGLBuffers();

        // Diagonal brace 2 (bottom-right to top-left)
        this.brace2 = new CGFobject(this.scene);
        this.brace2.vertices = [
            dw, 0, z,  dw - t, 0, z,
            -dw, dh, z,  -dw + t, dh, z
        ];
        this.brace2.indices = [0,1,2, 1,2,3, 2,1,0, 3,2,1];
        this.brace2.normals = [0,0,1, 0,0,1, 0,0,1, 0,0,1];
        this.brace2.texCoords = [1,1, 0.9,1, 0,0, 0.1,0];
        this.brace2.primitiveType = this.scene.gl.TRIANGLES;
        this.brace2.initGLBuffers();
    }

    display() {
        // Walls
        this.wallMat.apply();
        this.wallFront.display();
        this.wallBack.display();
        this.wallLeft.display();
        this.wallRight.display();
        this.gableFront.display();
        this.gableBack.display();

        // Roof
        this.roofMat.apply();
        this.roofLL.display();
        this.roofLR.display();
        this.roofUL.display();
        this.roofUR.display();

        // Door
        this.doorMat.apply();
        this.doorQuad.display();

        // Door cross-braces (white trim)
        this.trimMat.apply();
        this.brace1.display();
        this.brace2.display();

        // Windows
        this.windowMat.apply();
        this.windowL1.display();
        this.windowL2.display();
        this.windowR1.display();
        this.windowR2.display();

        // Floor (reuse door material as dirt floor)
        this.doorMat.apply();
        this.floor.display();
    }
}
