import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';

export class MyCloud extends CGFobject {
    constructor(scene, x, y, z, scale) {
        super(scene);
        this.position = [x, y, z];
        this.scale = scale || 1.0;
        this.initBuffers();
        this.initMaterials();
    }

    initBuffers() {
        this.vertices = [
            -1, -0.5, 0,
             1, -0.5, 0,
             1,  0.5, 0,
            -1,  0.5, 0,
        ];
        this.indices = [0, 1, 2, 0, 2, 3];
        this.normals = [0,0,1, 0,0,1, 0,0,1, 0,0,1];
        this.texCoords = [0,1, 1,1, 1,0, 0,0];
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    initMaterials() {
        this.appearance = new CGFappearance(this.scene);
        this.appearance.setAmbient(1, 1, 1, 1);
        this.appearance.setDiffuse(1, 1, 1, 1);
        this.appearance.setSpecular(0, 0, 0, 1);
        this.appearance.setShininess(1);
        this.appearance.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
        this.texture = new CGFtexture(this.scene, 'textures/cloud.png');
        this.appearance.setTexture(this.texture);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(...this.position);

        // Billboard: cancel out the rotation part of the modelview matrix
        const mv = this.scene.getMatrix();
        mv[0] = 1; mv[1] = 0; mv[2] = 0;
        mv[4] = 0; mv[5] = 1; mv[6] = 0;
        mv[8] = 0; mv[9] = 0; mv[10] = 1;
        //this.scene.loadMatrix(mv);

        this.scene.scale(this.scale, this.scale, this.scale);

        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        this.appearance.apply();
        super.display();
        this.scene.gl.disable(this.scene.gl.BLEND);

        this.scene.popMatrix();
    }
}