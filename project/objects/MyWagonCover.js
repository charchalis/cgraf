import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCylinder } from '../../tp3/MyCylinder.js';

export class MyWagonCover extends CGFobject {
    constructor(scene) {
        super(scene);

        this.cylinder = new MyCylinder(scene, 32, 1);
        this.initMaterials();
    }

    initMaterials() {
        this.cloth = new CGFappearance(this.scene);
        this.cloth.setAmbient(0.65, 0.60, 0.50, 1);
        this.cloth.setDiffuse(0.85, 0.80, 0.65, 1);
        this.cloth.setSpecular(0.05, 0.05, 0.05, 1);
        this.cloth.setShininess(5);
    }

    display() {
        this.cloth.apply();

        // meia cobertura de lona
        this.scene.pushMatrix();
        for (let i = 0; i < 16; i++) {
            this.scene.pushMatrix();
        
            const angle = -Math.PI / 2 + (i / 15) * Math.PI;
        
            const x = Math.cos(angle);
            const y = Math.sin(angle);
        
            this.scene.translate(x * 1.15, y * 0.7, 0);
            this.scene.scale(0.08, 0.08, 2.2);
        
            this.cylinder.display();
        
            this.scene.popMatrix();
        }
        this.scene.popMatrix();
    }
}