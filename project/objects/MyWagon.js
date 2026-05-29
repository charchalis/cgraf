import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyWagon extends CGFobject {
    constructor(scene, options = {}) {
        super(scene);

        this.bedLength = options.bedLength ?? 8.0;
        this.bedWidth = options.bedWidth ?? 4.2;
        this.bedHeight = options.bedHeight ?? 1.2;
        this.wheelRadius = options.wheelRadius ?? 1.2;
        this.wheelThickness = options.wheelThickness ?? 0.35;
        this.tongueLength = options.tongueLength ?? 5.0;

        this.coverLength = this.bedLength * 0.5;
        this.coverHeight = 2.2;
        this.coverRadius = options.coverRadius ?? this.bedWidth * 0.6;

        this.horseModel = options.horseModel ?? null;
        this.horseMaterial = options.horseMaterial ?? null;
        this.horseScale = options.horseScale ?? 1.0;
        this.horseScaleY = options.horseScaleY ?? this.horseScale;
        this.horseOffset = options.horseOffset ?? [0, 0, 0];
        this.horsePairOffsetX = options.horsePairOffsetX ?? 0;
        this.showHorse = options.showHorse ?? true;

        this.wheelRotation = 0;
        this.horsePhase = 0;

        this.initMaterials();
        this.initGeometry();
    }

    initMaterials() {
        this.woodMat = new CGFappearance(this.scene);
        this.woodMat.setAmbient(0.35, 0.2, 0.12, 1);
        this.woodMat.setDiffuse(0.75, 0.45, 0.25, 1);
        this.woodMat.setSpecular(0.06, 0.05, 0.04, 1);
        this.woodMat.setShininess(6);
        this.woodMat.setTexture(this.createWoodTexture());
        this.woodMat.setTextureWrap('REPEAT', 'REPEAT');

        this.darkWoodMat = new CGFappearance(this.scene);
        this.darkWoodMat.setAmbient(0.25, 0.16, 0.1, 1);
        this.darkWoodMat.setDiffuse(0.45, 0.28, 0.16, 1);
        this.darkWoodMat.setSpecular(0.08, 0.06, 0.05, 1);
        this.darkWoodMat.setShininess(8);
        this.darkWoodMat.setTexture(this.createWoodTexture(120, 60, 35));
        this.darkWoodMat.setTextureWrap('REPEAT', 'REPEAT');

        this.clothMat = new CGFappearance(this.scene);
        this.clothMat.setAmbient(0.5, 0.48, 0.4, 1);
        this.clothMat.setDiffuse(0.85, 0.8, 0.68, 1);
        this.clothMat.setSpecular(0.05, 0.05, 0.05, 1);
        this.clothMat.setShininess(3);
        this.clothMat.setTexture(this.createClothTexture());
        this.clothMat.setTextureWrap('REPEAT', 'REPEAT');

        this.metalMat = new CGFappearance(this.scene);
        this.metalMat.setAmbient(0.2, 0.2, 0.2, 1);
        this.metalMat.setDiffuse(0.4, 0.4, 0.4, 1);
        this.metalMat.setSpecular(0.6, 0.6, 0.6, 1);
        this.metalMat.setShininess(30);
    }

    createWoodTexture(baseR = 150, baseG = 80, baseB = 45) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
        ctx.fillRect(0, 0, 256, 256);

        const plankH = 18;
        for (let y = 0; y < 256; y += plankH) {
            const shade = (Math.random() - 0.5) * 30;
            ctx.fillStyle = `rgb(${baseR + shade},${baseG + shade * 0.6},${baseB + shade * 0.4})`;
            ctx.fillRect(0, y, 256, plankH - 1);

            ctx.strokeStyle = 'rgba(0,0,0,0.25)';
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(256, y);
            ctx.stroke();
        }

        for (let i = 0; i < 400; i++) {
            const x = Math.random() * 256;
            const y = Math.random() * 256;
            ctx.fillStyle = 'rgba(40,20,10,0.2)';
            ctx.fillRect(x, y, Math.random() * 6 + 1, 1);
        }

        return new CGFtexture(this.scene, c.toDataURL());
    }

    createClothTexture() {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = '#d7caa6';
        ctx.fillRect(0, 0, 256, 256);

        for (let i = 0; i < 12; i++) {
            const x = i * 22 + (i % 2) * 6;
            ctx.strokeStyle = 'rgba(170,150,110,0.5)';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x - 10, 256);
            ctx.stroke();
        }

        for (let i = 0; i < 900; i++) {
            const x = Math.random() * 256;
            const y = Math.random() * 256;
            ctx.fillStyle = 'rgba(120,100,70,0.12)';
            ctx.fillRect(x, y, 1, 1);
        }

        return new CGFtexture(this.scene, c.toDataURL());
    }

    initGeometry() {
        this.unitBox = this.createBox(1, 1, 1);
        this.wheel = this.createCylinder(this.wheelRadius, this.wheelThickness, 24, true);
        this.wheelRim = this.createCylinder(this.wheelRadius * 1.06, this.wheelThickness * 0.22, 24, false);
        this.wheelHub = this.createCylinder(this.wheelRadius * 0.18, this.wheelThickness * 0.9, 16, true);
        this.axle = this.createCylinder(0.08, this.bedWidth + 0.6, 16, false);
        this.coverCanopy = this.createCylinder(this.coverRadius, this.coverLength, 32, false);
        this.coverRib = this.createCylinder(this.coverRadius, 0.18, 24, false);
    }

    createBox(w, h, d) {
        const obj = new CGFobject(this.scene);
        const hw = w / 2;
        const hh = h / 2;
        const hd = d / 2;

        const verts = [];
        const norms = [];
        const tex = [];
        const idx = [];

        const addFace = (v0, v1, v2, v3, nx, ny, nz) => {
            const base = verts.length / 3;
            verts.push(...v0, ...v1, ...v2, ...v3);
            norms.push(nx, ny, nz, nx, ny, nz, nx, ny, nz, nx, ny, nz);
            tex.push(0, 1, 1, 1, 1, 0, 0, 0);
            idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
            idx.push(base + 2, base + 1, base, base + 3, base + 2, base);
        };

        addFace([-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd], 0, 0, 1);
        addFace([hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd], 0, 0, -1);
        addFace([-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd], -1, 0, 0);
        addFace([hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd], 1, 0, 0);
        addFace([-hw, hh, hd], [hw, hh, hd], [hw, hh, -hd], [-hw, hh, -hd], 0, 1, 0);
        addFace([-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd], 0, -1, 0);

        obj.vertices = verts;
        obj.normals = norms;
        obj.texCoords = tex;
        obj.indices = idx;
        obj.primitiveType = this.scene.gl.TRIANGLES;
        obj.initGLBuffers();
        return obj;
    }

    createCylinder(radius, length, slices, capped = true) {
        const obj = new CGFobject(this.scene);
        const verts = [];
        const norms = [];
        const tex = [];
        const idx = [];

        const half = length / 2;
        for (let i = 0; i <= slices; i++) {
            const t = (i / slices) * Math.PI * 2;
            const y = Math.cos(t) * radius;
            const z = Math.sin(t) * radius;

            verts.push(-half, y, z, half, y, z);
            norms.push(0, y / radius, z / radius, 0, y / radius, z / radius);
            tex.push(i / slices, 1, i / slices, 0);
        }

        for (let i = 0; i < slices; i++) {
            const a = i * 2;
            const b = a + 1;
            const c = a + 2;
            const d = a + 3;
            idx.push(a, b, c, b, d, c);
            idx.push(c, b, a, c, d, b);
        }

        if (capped) {
            const base = verts.length / 3;
            verts.push(-half, 0, 0, half, 0, 0);
            norms.push(-1, 0, 0, 1, 0, 0);
            tex.push(0.5, 0.5, 0.5, 0.5);

            for (let i = 0; i < slices; i++) {
                const t = (i / slices) * Math.PI * 2;
                const y = Math.cos(t) * radius;
                const z = Math.sin(t) * radius;
                verts.push(-half, y, z, half, y, z);
                norms.push(-1, 0, 0, 1, 0, 0);
                tex.push(0.5 + y / (2 * radius), 0.5 + z / (2 * radius));
                tex.push(0.5 + y / (2 * radius), 0.5 + z / (2 * radius));
            }

            for (let i = 0; i < slices; i++) {
                const capIdx = base + 2 + i * 2;
                idx.push(base, capIdx + 2, capIdx);
                idx.push(base + 1, capIdx + 1, capIdx + 3);
            }
        }

        obj.vertices = verts;
        obj.normals = norms;
        obj.texCoords = tex;
        obj.indices = idx;
        obj.primitiveType = this.scene.gl.TRIANGLES;
        obj.initGLBuffers();
        return obj;
    }

    update(wagonSpeed) {
        if (!Number.isFinite(wagonSpeed)) return;

        this.wheelRotation -= wagonSpeed / Math.max(0.01, this.wheelRadius);
        this.horsePhase += Math.abs(wagonSpeed) * 2.2;
    }

    display() {
        const bedFloor = this.wheelRadius + 0.4;

        this.woodMat.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, bedFloor + this.bedHeight / 2, 0);
        this.scene.scale(this.bedWidth, this.bedHeight, this.bedLength);
        this.unitBox.display();
        this.scene.popMatrix();

        // Planked bed surface
        const plankCount = 6;
        const plankGap = 0.04;
        const plankT = 0.06;
        const plankW = (this.bedWidth - 0.3 - plankGap * (plankCount - 1)) / plankCount;
        const plankY = bedFloor + this.bedHeight + plankT / 2 - 0.02;
        for (let i = 0; i < plankCount; i++) {
            const x = -this.bedWidth / 2 + plankW / 2 + i * (plankW + plankGap);
            this.scene.pushMatrix();
            this.scene.translate(x, plankY, 0);
            this.scene.scale(plankW, plankT, this.bedLength - 0.2);
            this.unitBox.display();
            this.scene.popMatrix();
        }

        // Undercarriage beams
        this.darkWoodMat.apply();
        const frameY = bedFloor - 0.25;
        const frameOffsetX = this.bedWidth * 0.28;
        for (const fx of [-frameOffsetX, frameOffsetX]) {
            this.scene.pushMatrix();
            this.scene.translate(fx, frameY, 0);
            this.scene.scale(0.26, 0.2, this.bedLength * 0.95);
            this.unitBox.display();
            this.scene.popMatrix();
        }

        this.scene.pushMatrix();
        this.scene.translate(0, frameY + 0.05, this.bedLength / 2 - 1.0);
        this.scene.scale(this.bedWidth * 0.8, 0.18, 0.22);
        this.unitBox.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, frameY + 0.05, -this.bedLength / 2 + 1.0);
        this.scene.scale(this.bedWidth * 0.8, 0.18, 0.22);
        this.unitBox.display();
        this.scene.popMatrix();

        const railH = 0.5;
        const railT = 0.18;
        const railY = bedFloor + this.bedHeight + railH / 2;
        const sideX = this.bedWidth / 2 - railT / 2;

        this.scene.pushMatrix();
        this.scene.translate(-sideX, railY, 0);
        this.scene.scale(railT, railH, this.bedLength);
        this.unitBox.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(sideX, railY, 0);
        this.scene.scale(railT, railH, this.bedLength);
        this.unitBox.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, railY, this.bedLength / 2 - railT / 2);
        this.scene.scale(this.bedWidth, railH, railT);
        this.unitBox.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, railY, -this.bedLength / 2 + railT / 2);
        this.scene.scale(this.bedWidth, railH, railT);
        this.unitBox.display();
        this.scene.popMatrix();

        const wheelZ = this.bedLength / 2 - 0.9;
        const wheelX = this.bedWidth / 2 + this.wheelThickness / 2;
        const wheelY = this.wheelRadius;

        const wheelPositions = [
            [wheelX, wheelY, wheelZ],
            [-wheelX, wheelY, wheelZ],
            [wheelX, wheelY, -wheelZ],
            [-wheelX, wheelY, -wheelZ]
        ];

        for (const [x, y, z] of wheelPositions) {
            this.scene.pushMatrix();
            this.scene.translate(x, y, z);
            this.scene.rotate(this.wheelRotation, -1, 0, 0);
            this.darkWoodMat.apply();
            this.wheel.display();

            // Spokes
            for (let i = 0; i < 6; i++) {
                this.scene.pushMatrix();
                this.scene.rotate((Math.PI * 2 * i) / 6, 1, 0, 0);
                this.scene.translate(0, 0, this.wheelRadius * 0.45);
                this.scene.scale(0.08, 0.08, this.wheelRadius * 0.9);
                this.unitBox.display();
                this.scene.popMatrix();
            }

            this.metalMat.apply();
            this.wheelHub.display();
            this.wheelRim.display();
            this.scene.popMatrix();
        }

        this.metalMat.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, wheelY, wheelZ);
        this.axle.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, wheelY, -wheelZ);
        this.axle.display();
        this.scene.popMatrix();

        this.woodMat.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, wheelY + 0.2, this.bedLength / 2 + this.tongueLength / 2);
        this.scene.scale(0.35, 0.25, this.tongueLength);
        this.unitBox.display();
        this.scene.popMatrix();

        // Canvas canopy with circular ribs
        const coverBaseY = bedFloor + this.bedHeight;
        const coverCenterY = coverBaseY + this.coverHeight * 0.6;
        const coverZ = -this.bedLength / 4;
        const coverScaleY = this.coverHeight / this.coverRadius;

        this.clothMat.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, coverCenterY, coverZ);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(1, coverScaleY, 1);
        this.coverCanopy.display();
        this.scene.popMatrix();

        this.metalMat.apply();
        const ribCount = 5;
        for (let i = 0; i < ribCount; i++) {
            const z = coverZ - this.coverLength / 2 + (this.coverLength / (ribCount - 1)) * i;
            this.scene.pushMatrix();
            this.scene.translate(0, coverCenterY, z);
            this.scene.rotate(Math.PI / 2, 0, 1, 0);
            this.scene.scale(1, coverScaleY, 1);
            this.coverRib.display();
            this.scene.popMatrix();
        }

        if (this.horseModel && this.showHorse) {
            const horseOffsets = this.horsePairOffsetX
                ? [-this.horsePairOffsetX, this.horsePairOffsetX]
                : [0];

            const horseBob = Math.sin(this.horsePhase) * 0.04;
            const horseNod = Math.sin(this.horsePhase + Math.PI / 2) * 0.05;

            const horseMaterial = this.horseMaterial ?? this.scene.horseMaterial;
            if (horseMaterial) {
                horseMaterial.apply();
            }

            for (const offsetX of horseOffsets) {
                this.scene.pushMatrix();
                this.scene.translate(
                    this.horseOffset[0] + offsetX,
                    this.horseOffset[1] + horseBob,
                    this.bedLength / 2 + this.tongueLength + 1.0 + this.horseOffset[2]
                );
                this.scene.rotate(horseNod, 1, 0, 0);
                this.scene.rotate(Math.PI / 2 + Math.PI, 0, 1, 0);
                this.scene.scale(this.horseScale, this.horseScaleY, this.horseScale);
                this.horseModel.display();
                this.scene.popMatrix();
            }
        }
    }
}
