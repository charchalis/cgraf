import { CGFappearance, CGFtexture, CGFobject } from "../../lib/CGF.js";
import { CGFobjModel } from "../../lib/extra/CGFobjModel.js";

export class MyHorse {
    constructor(scene) {
        this.scene = scene;

        this.model = new CGFobjModel(scene, 'models/horse.obj');

        this.material = new CGFappearance(scene);
        this.material.setAmbient(0.6, 0.4, 0.2, 1.0);
        this.material.setDiffuse(0.8, 0.55, 0.3, 1.0);
        this.material.setSpecular(0.4, 0.3, 0.2, 1.0);
        this.material.setShininess(32);
        this.material.setTexture(new CGFtexture(this.scene, 'imgs/horse_fur.png'));
        this.material.setTextureWrap('REPEAT', 'REPEAT');

        this.eyeMat = new CGFappearance(scene);
        this.eyeMat.setAmbient(0.02, 0.02, 0.02, 1.0);
        this.eyeMat.setDiffuse(0.05, 0.05, 0.05, 1.0);
        this.eyeMat.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.eyeMat.setShininess(8);

        this.eyeBox = this._createBox(1, 1, 1);
    }

    _createBox(w, h, d) {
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

    /**
     * Apply the horse material and render the OBJ model.
     * Call this inside a pushMatrix/popMatrix block with any
     * desired transforms already applied.
     */
    display() {
        this.material.apply();
        this.model.display();

        // Simple eyes placed near the head.
        this.eyeMat.apply();
        const eyeSize = 0.08;
        const eyeX = 1.46;
        const eyeY = 1.33;
        const eyeZ = 0.26;

        this.scene.pushMatrix();
        this.scene.translate(eyeX, eyeY, eyeZ);
        this.scene.scale(eyeSize, eyeSize, eyeSize);
        this.eyeBox.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(eyeX, eyeY, -eyeZ);
        this.scene.scale(eyeSize, eyeSize, eyeSize);
        this.eyeBox.display();
        this.scene.popMatrix();
    }
}