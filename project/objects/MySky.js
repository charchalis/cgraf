import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyDome } from './MyDome.js';

import { MyQuad } from '../../tp2/MyQuad.js';

export class MySky extends CGFobject {

    constructor(scene) {
        super(scene);

        this.skyDome = new MyDome(scene, 64, 32);
        this.cloudDome = new MyDome(scene, 64, 32);
        this.sunQuad = new MyQuad(scene);

        this.cloudRotation = 0;

        this.skyRadius = 120;
        this.cloudRadius = 120;

        this.initAppearances();
    }

    initAppearances() {

        // SKY

        this.skyTexture = new CGFtexture(
            this.scene,
            'textures/sky.png'
        );

        this.skyAppearance = new CGFappearance(this.scene);
        this.skyAppearance.setAmbient(1, 1, 1, 1);
        this.skyAppearance.setDiffuse(0, 0, 0, 1);
        this.skyAppearance.setSpecular(0, 0, 0, 1);
        this.skyAppearance.setShininess(1);

        this.skyAppearance.setTexture(this.skyTexture);
        this.skyAppearance.setTextureWrap(
            'REPEAT',
            'CLAMP_TO_EDGE'
        );

        // CLOUDS

        this.cloudTexture = new CGFtexture(
            this.scene,
            'textures/clouds_gallore.png'
        );

        this.cloudAppearance = new CGFappearance(this.scene);
        this.cloudAppearance.setAmbient(1, 1, 1, 1);
        this.cloudAppearance.setDiffuse(0, 0, 0, 1);
        this.cloudAppearance.setSpecular(0, 0, 0, 1);
        this.cloudAppearance.setShininess(1);
        this.cloudAppearance.setEmission(1, 1, 1, 1);

        this.cloudAppearance.setTexture(this.cloudTexture);
        this.cloudAppearance.setTextureWrap(
            'REPEAT',
            'CLAMP_TO_EDGE'
        );

        // SUN

        this.sunTexture = new CGFtexture(
            this.scene,
            'images/sun.png'
        );

        this.sunAppearance = new CGFappearance(this.scene);
        this.sunAppearance.setAmbient(1, 1, 1, 1);
        this.sunAppearance.setDiffuse(1, 1, 1, 1);
        this.sunAppearance.setSpecular(0, 0, 0, 1);
        this.sunAppearance.setShininess(1);

        this.sunAppearance.setTexture(this.sunTexture);
    }

    update(t) {

        // slow cloud motion

        this.cloudRotation = t * 0.002;
    }

    display() {

        const gl = this.scene.gl;

        gl.depthMask(false);

        //
        // SKY DOME
        //

        this.scene.pushMatrix();

        this.scene.translate(
            0,0,0
        );

        this.scene.scale(
            this.skyRadius,
            this.skyRadius,
            this.skyRadius
        );

        this.skyAppearance.apply();
        this.skyDome.display();

        this.scene.popMatrix();

        //
        // CLOUD DOME
        //

        this.scene.pushMatrix();

        this.scene.rotate(
            this.cloudRotation,
            0,
            1,
            0
        );

        this.scene.scale(
            this.cloudRadius,
            this.cloudRadius,
            this.cloudRadius
        );


        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        this.cloudAppearance.apply();
        this.cloudDome.display();

        gl.disable(gl.BLEND);

        this.scene.popMatrix();

        //
        // SUN
        //

        this.scene.pushMatrix();

        this.scene.translate(
            200,
            150,
            -300
        );

        this.scene.scale(
            60,
            60,
            60
        );

        this.sunAppearance.apply();
        this.sunQuad.display();

        this.scene.popMatrix();

        gl.depthMask(true);
    }
}