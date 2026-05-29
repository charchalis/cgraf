import { CGFobject, CGFappearance } from '../../lib/CGF.js';

export class MyArrow extends CGFobject {

    constructor(scene, pyramid, cone) {
        super(scene);

        this.pyramid = pyramid;
        this.cone = cone;

        this.material = new CGFappearance(scene);
        this.material.setAmbient(1, 0.1, 0.1, 1);
        this.material.setDiffuse(1, 0.1, 0.1, 1);
        this.material.setSpecular(0.2, 0.2, 0.2, 1);
        this.material.setShininess(10);
    }

    display() {

        this.material.apply();

        // shaft
        this.scene.pushMatrix();
        this.scene.scale(0.12, 1.0, 0.12);
        this.cone.display();
        this.scene.popMatrix();

        // tip
        this.scene.pushMatrix();
        this.scene.translate(0, -0.2, 0);
        this.scene.rotate(Math.PI, 1, 0, 0);
        this.scene.scale(0.35, 0.5, 0.35);
        this.pyramid.display();
        this.scene.popMatrix();
    }
}