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
            -0.5, -0.5, -0.5,//0
            -0.5, -0.5, 0.5,//1
            -0.5, 0.5, -0.5,//2
            -0.5, 0.5, 0.5,	//3
            0.5, -0.5, -0.5,//4
            0.5, -0.5, 0.5,	//5
            0.5, 0.5, -0.5,	//6
            0.5, 0.5, 0.5	//7
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            //face traseira (back)
            2, 0, 4,
            2, 4, 6,
            4, 0, 2,  // reversed
            6, 4, 2,  // reversed
            //face frontal (front)
            3, 1, 5,
            3, 5, 7,
            5, 1, 3,  // reversed
            7, 5, 3,  // reversed
            //face inferior (bottom)
            0, 1, 5,
            0, 5, 4,
            5, 1, 0,  // reversed
            4, 5, 0,  // reversed
            //face superior (top)
            2, 3, 7,
            2, 7, 6,
            7, 3, 2,  // reversed
            6, 7, 2,  // reversed
            //face esquerda (left)
            0, 2, 3,
            0, 3, 1,
            3, 2, 0,  // reversed
            1, 3, 0,  // reversed
            //face direita (right)
            4, 5, 7,
            4, 7, 6,
            7, 5, 4,  // reversed
            6, 7, 4,  // reversed
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

