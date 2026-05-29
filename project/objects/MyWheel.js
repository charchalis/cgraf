import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCylinder } from '../../tp3/MyCylinder.js';

export class MyWheel extends CGFobject {
    constructor(scene) {
        super(scene);

        this.cylinder = new MyCylinder(scene, 24, 1);

        this.initMaterials();
    }

    initMaterials() {
        this.tire = new CGFappearance(this.scene);
        this.tire.setAmbient(0.1, 0.1, 0.1, 1);
        this.tire.setDiffuse(0.2, 0.2, 0.2, 1);
        this.tire.setSpecular(0.05, 0.05, 0.05, 1);
        this.tire.setShininess(5);
    }

    display() {
        this.tire.apply();

        this.scene.pushMatrix();
        this.scene.scale(1, 1, 0.35);
        this.cylinder.display();
        this.scene.popMatrix();
    }
}