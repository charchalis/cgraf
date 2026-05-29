import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";

/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.diamond = new MyDiamond(scene);
        this.triangle = new MyTriangle(scene);
        this.parallelogram = new MyParallelogram(scene);
        this.triangleSmallPurple = new MyTriangleSmall(scene);
        this.triangleSmallRed = new MyTriangleSmall(scene, [0.25, 0.75, 0.75, 0.75, 0.5, 0.5]);
        this.triangleBigBlue = new MyTriangleBig(scene);
        this.triangleBigOrange = new MyTriangleBig(scene, [1.0, 0.0, 1.0, 1.0, 0.5, 0.5]);


        //-----------materials (ex 1.5)--------------//

        //Green
        this.greenMat = new CGFappearance(scene);
        this.greenMat.setAmbient(0.0, 0.3, 0.0, 1.0);
        this.greenMat.setDiffuse(0.0, 1.0, 0.0, 1.0);
        this.greenMat.setSpecular(0.9, 0.9, 0.9, 1.0); // HIGH specular
        //this.greenMat.setShininess(50.0);

        // Purple
        this.purpleMat = new CGFappearance(scene);
        this.purpleMat.setAmbient(0.2, 0.0, 0.3, 1.0);
        this.purpleMat.setDiffuse(0.6, 0.0, 1.0, 1.0);
        this.purpleMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.purpleMat.setShininess(50.0);

        // Orange
        this.orangeMat = new CGFappearance(scene);
        this.orangeMat.setAmbient(0.3, 0.15, 0.0, 1.0);
        this.orangeMat.setDiffuse(1.0, 0.5, 0.0, 1.0);
        this.orangeMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.orangeMat.setShininess(50.0);

        // Light blue
        this.blueMat = new CGFappearance(scene);
        this.blueMat.setAmbient(0.1, 0.2, 0.3, 1.0);
        this.blueMat.setDiffuse(0.3, 0.7, 1.0, 1.0);
        this.blueMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.blueMat.setShininess(50.0);

        // Pink
        this.pinkMat = new CGFappearance(scene);
        this.pinkMat.setAmbient(0.3, 0.2, 0.2, 1.0);
        this.pinkMat.setDiffuse(1.0, 0.6, 0.8, 1.0);
        this.pinkMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.pinkMat.setShininess(50.0);

        // Red
        this.redMat = new CGFappearance(scene);
        this.redMat.setAmbient(0.3, 0.0, 0.0, 1.0);
        this.redMat.setDiffuse(1.0, 0.0, 0.0, 1.0);
        this.redMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.redMat.setShininess(50.0);

        // Yellow
        this.yellowMat = new CGFappearance(scene);
        this.yellowMat.setAmbient(0.3, 0.3, 0.0, 1.0);
        this.yellowMat.setDiffuse(1.0, 1.0, 0.0, 1.0);
        this.yellowMat.setSpecular(0.9, 0.9, 0.9, 1.0);
        //this.yellowMat.setShininess(50.0);

        // Tangram Material
        this.tangramMaterial = new CGFappearance(scene);
        this.tangramMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.tangramMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.tangramMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.tangramMaterial.setShininess(10.0);
        this.tangramMaterial.loadTexture('images/tangram.png');
    }
    
    display() {
        //Green diamond
        this.scene.pushMatrix();
        this.scene.translate(0, 1, 0);
        this.tangramMaterial.apply();
        this.diamond.display();
        this.scene.popMatrix();
        
        //Purple small triangle
        this.scene.pushMatrix();
        this.scene.translate(1, 0, 0);
        this.tangramMaterial.apply();
        this.triangleSmallPurple.display();
        this.scene.popMatrix();
        
        //Orange large triangle
        this.scene.pushMatrix();
        this.scene.translate(-2, 0, 0);
        this.tangramMaterial.apply();
        this.triangleBigOrange.display();
        this.scene.popMatrix();
        
        //Light blue large triangle
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.tangramMaterial.apply();
        this.triangleBigBlue.display();
        this.scene.popMatrix();
        
        //Pink medium triangle
        this.scene.pushMatrix();
        this.scene.translate(2, -Math.sqrt(2), 0);
        this.scene.rotate(-Math.PI * 3/4, 0, 0, 1);
        this.tangramMaterial.apply();
        this.triangle.display();
        this.scene.popMatrix();
        
        //Red small triangle
        this.scene.pushMatrix();
        this.scene.translate(0, -3, 0);
        this.tangramMaterial.apply()
        this.triangleSmallRed.display();
        this.scene.popMatrix();
        
        //Yellow parallelogram
        this.scene.pushMatrix();
        this.scene.translate(5 - Math.sqrt(2), -Math.sqrt(2), 0);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.tangramMaterial.apply();
        this.parallelogram.display();
        this.scene.popMatrix();
    }


}