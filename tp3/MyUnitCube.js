import {CGFobject} from '../lib/CGF.js';
/**
 * MyCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // Front
        -0.5,-0.5,0.5,
        0.5,-0.5,0.5,
        0.5, 0.5,0.5,
       -0.5, 0.5,0.5,

       // Back
       -0.5,-0.5,-0.5,
       -0.5, 0.5,-0.5,
        0.5, 0.5,-0.5,
        0.5,-0.5,-0.5,

       // Top
       -0.5,0.5,-0.5,
       -0.5,0.5, 0.5,
        0.5,0.5, 0.5,
        0.5,0.5,-0.5,

       // Bottom
       -0.5,-0.5,-0.5,
        0.5,-0.5,-0.5,
        0.5,-0.5, 0.5,
       -0.5,-0.5, 0.5,

       // Right
        0.5,-0.5,-0.5,
        0.5, 0.5,-0.5,
        0.5, 0.5, 0.5,
        0.5,-0.5, 0.5,

       // Left
       -0.5,-0.5,-0.5,
       -0.5,-0.5, 0.5,
       -0.5, 0.5, 0.5,
       -0.5, 0.5,-0.5
        ];

        this.indices = [
            0,1,2, 0,2,3,       // front
            4,5,6, 4,6,7,       // back
            8,9,10, 8,10,11,    // top
            12,13,14, 12,14,15, // bottom
            16,17,18, 16,18,19, // right
            20,21,22, 20,22,23  // left
        ];

        this.normals = [
            // Front
            0,0,1, 0,0,1, 0,0,1, 0,0,1,
    
            // Back
            0,0,-1, 0,0,-1, 0,0,-1, 0,0,-1,
    
            // Top
            0,1,0, 0,1,0, 0,1,0, 0,1,0,
    
            // Bottom
            0,-1,0, 0,-1,0, 0,-1,0, 0,-1,0,
    
            // Right
            1,0,0, 1,0,0, 1,0,0, 1,0,0,
    
            // Left
            -1,0,0, -1,0,0, -1,0,0, -1,0,0
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

