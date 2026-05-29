import {CGFobject} from '../lib/CGF.js';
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
    }
    
    display() {
        //Green diamond
        this.scene.pushMatrix();
        this.scene.translate(0, 1, 0);
        this.scene.setDiffuse(0.0, 1.0, 0.0, 1.0); // Green color
        this.diamond.display();
        this.scene.popMatrix();
        
        //Purple small triangle
        this.scene.pushMatrix();
        this.scene.translate(1, 0, 0);
        this.scene.setDiffuse(0.6, 0.0, 1.0, 1.0); // Purple color
        this.triangleSmall.display();
        this.scene.popMatrix();
        
        //Orange large triangle
        this.scene.pushMatrix();
        this.scene.translate(-2, 0, 0);
        this.scene.setDiffuse(1.0, 0.5, 0.0, 1.0); // Orange color
        this.triangleBig.display();
        this.scene.popMatrix();
        
        //Light blue large triangle
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.setDiffuse(0.3, 0.7, 1.0, 1.0); // Light blue color
        this.triangleBig.display();
        this.scene.popMatrix();
        
        //Pink medium triangle
        this.scene.pushMatrix();
        this.scene.translate(2, -Math.sqrt(2), 0);
        this.scene.rotate(-Math.PI * 3/4, 0, 0, 1);
        this.scene.setDiffuse(1.0, 0.6, 0.8, 1.0); // Pink color
        this.triangle.display();
        this.scene.popMatrix();
        
        //Red small triangle
        this.scene.pushMatrix();
        this.scene.translate(0, -3, 0);
        this.scene.setDiffuse(1.0, 0.0, 0.0, 1.0); // Red color
        this.triangleSmall.display();
        this.scene.popMatrix();
        
        //Yellow parallelogram
        this.scene.pushMatrix();
        this.scene.translate(5 - Math.sqrt(2), -Math.sqrt(2), 0);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.setDiffuse(1.0, 1.0, 0.0, 1.0); // Yellow color
        this.parallelogram.display();
        this.scene.popMatrix();
    }
}
