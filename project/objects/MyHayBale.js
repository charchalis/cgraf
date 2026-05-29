import { CGFobject, CGFappearance } from '../../lib/CGF.js';

export class MyHayBale extends CGFobject {
    constructor(scene, cube) {
        super(scene);

        this.cube = cube;

        this.initMaterials();
    }

    initMaterials() {

        this.hayMat = new CGFappearance(this.scene);
        this.hayMat.setAmbient(0.8, 0.65, 0.2, 1);
        this.hayMat.setDiffuse(0.95, 0.75, 0.25, 1);
        this.hayMat.setSpecular(0.05, 0.05, 0.05, 1);
        this.hayMat.setShininess(4);

        this.ropeMat = new CGFappearance(this.scene);
        this.ropeMat.setAmbient(0.35, 0.2, 0.1, 1);
        this.ropeMat.setDiffuse(0.45, 0.3, 0.15, 1);
        this.ropeMat.setSpecular(0.02, 0.02, 0.02, 1);
        this.ropeMat.setShininess(2);
    }

    display() {

        // bale body
        this.hayMat.apply();

        this.scene.pushMatrix();
        this.scene.scale(1.4, 0.75, 0.9);
        this.cube.display();
        this.scene.popMatrix();

        // rope 1
        this.ropeMat.apply();

        this.scene.pushMatrix();
        this.scene.translate(-0.35, 0, 0);
        this.scene.scale(0.05, 0.8, 0.92);
        this.cube.display();
        this.scene.popMatrix();

        // rope 2
        this.scene.pushMatrix();
        this.scene.translate(0.35, 0, 0);
        this.scene.scale(0.05, 0.8, 0.92);
        this.cube.display();
        this.scene.popMatrix();
    }
}