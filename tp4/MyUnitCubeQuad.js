import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';
/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, topTex, frontTex, rightTex, backTex, leftTex, bottomTex) {
        super(scene);
        this.quad = new MyQuad(scene);
        
        this.topTex = topTex;
        this.frontTex = frontTex;
        this.rightTex = rightTex;
        this.backTex = backTex;
        this.leftTex = leftTex;
        this.bottomTex = bottomTex;
    }
    
    display() {
        // Front face (z = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.5);
        if (this.frontTex) {
            this.frontTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
        
        // Back face (z = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        if (this.backTex) {
            this.backTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
        
        // Right face (x = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        if (this.rightTex) {
            this.rightTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
        
        // Left face (x = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        if (this.leftTex) {
            this.leftTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
        
        // Top face (y = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        if (this.topTex) {
            this.topTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
        
        // Bottom face (y = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        if (this.bottomTex) {
            this.bottomTex.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
    }
}
