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
        this.triangleSmall = new MyTriangleSmall(scene);
        this.triangleBig = new MyTriangleBig(scene);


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
    }
    
    display() {
<<<<<<< HEAD
        // Diamond -> Custom material
        this.scene.pushMatrix();
        this.scene.translate(0, 1, 0);
        this.scene.customMaterial.apply();
        this.diamond.display();
        this.scene.popMatrix(); 

        // Purple small triangle
        this.scene.pushMatrix();
        this.scene.translate(0.1, 2.1, 0);
        this.scene.rotate(Math.PI / 4, 0, 0, 1);
        this.matPurple.apply();
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Pink medium triangle
        this.scene.pushMatrix();
        this.scene.translate(1.4, 0, 0);
        this.scene.rotate(5 * Math.PI / 4, 0, 0, 1);
        this.matPink.apply();
        this.triangle.display();
        this.scene.popMatrix();

        // Orange big triangle
        this.scene.pushMatrix();
        this.scene.translate(1.4, -1.4, 0);
        this.scene.rotate(Math.PI / 4, 0, 0, 1);
        this.matOrange.apply();
        this.triangleBig.display();
        this.scene.popMatrix();

        // Blue big triangle
        this.scene.pushMatrix();
        this.scene.translate(-1.42, -1.4, 0);
        this.scene.rotate(5 * Math.PI / 4, 0, 0, 1);
        this.matBlue.apply();
        this.triangleBig.display();
        this.scene.popMatrix();

        // Yellow parallelogram
        this.scene.pushMatrix();
        this.scene.translate(-4.2, -4.2, 0);
        this.scene.scale(-1, 1, 1);
        this.scene.rotate(3 * Math.PI / 4, 0, 0, 1);
        this.matYellow.apply();
=======
        //Green diamond
        this.scene.pushMatrix();
        this.scene.translate(0, 1, 0);
        this.greenMat.apply();
        this.diamond.display();
        this.scene.popMatrix();
        
        //Purple small triangle
        this.scene.pushMatrix();
        this.scene.translate(1, 0, 0);
        this.purpleMat.apply();
        this.triangleSmall.display();
        this.scene.popMatrix();
        
        //Orange large triangle
        this.scene.pushMatrix();
        this.scene.translate(-2, 0, 0);
        this.orangeMat.apply();
        this.triangleBig.display();
        this.scene.popMatrix();
        
        //Light blue large triangle
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.blueMat.apply();
        this.triangleBig.display();
        this.scene.popMatrix();
        
        //Pink medium triangle
        this.scene.pushMatrix();
        this.scene.translate(2, -Math.sqrt(2), 0);
        this.scene.rotate(-Math.PI * 3/4, 0, 0, 1);
        this.pinkMat.apply();
        this.triangle.display();
        this.scene.popMatrix();
        
        //Red small triangle
        this.scene.pushMatrix();
        this.scene.translate(0, -3, 0);
        this.redMat.apply()
        this.triangleSmall.display();
        this.scene.popMatrix();
        
        //Yellow parallelogram
        this.scene.pushMatrix();
        this.scene.translate(5 - Math.sqrt(2), -Math.sqrt(2), 0);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.yellowMat.apply();
>>>>>>> main
        this.parallelogram.display();
        this.scene.popMatrix();

        // Red small triangle
        this.scene.pushMatrix();
        this.scene.translate(0.7, -3.5, 0);
        this.scene.rotate(3 * Math.PI / 4, 0, 0, 1);
        this.matRed.apply();
        this.triangleSmall.display();
        this.scene.popMatrix();
    }

    enableNormalViz() {
        this.diamond.enableNormalViz();
        this.triangle.enableNormalViz();
        this.triangleBig.enableNormalViz();
        this.triangleSmall.enableNormalViz();
        this.parallelogram.enableNormalViz();
    }

    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.triangle.disableNormalViz();
        this.triangleBig.disableNormalViz();
        this.triangleSmall.disableNormalViz();
        this.parallelogram.disableNormalViz();
    }


}