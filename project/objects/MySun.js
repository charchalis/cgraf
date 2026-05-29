import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MySun
 * @constructor
 * @param scene - Reference to MyScene object
 * @param radius - Radius of the sun sphere
 * @param elevation - Elevation angle in radians (0 = horizon, PI/2 = zenith)
 * @param azimuth - Azimuth angle in radians (rotation around Y axis)
 * @param distance - Distance from origin to place the sun
 */
export class MySun extends CGFobject {
    constructor(scene, radius = 0.5, elevation = Math.PI / 4, azimuth = Math.PI / 4, distance = 8) {
        super(scene);
        this.radius = radius;
        this.elevation = elevation;
        this.azimuth = azimuth;
        this.distance = distance;

        this.sphere = new MySphere(scene, 20, 10);
        this.initMaterials();
    }

    initMaterials() {
        // Self-illuminated sun appearance: bright yellow/orange, no specular
        this.appearance = new CGFappearance(this.scene);
        this.appearance.setAmbient(1.0, 0.9, 0.3, 1.0);
        this.appearance.setDiffuse(1.0, 0.85, 0.2, 1.0);
        this.appearance.setSpecular(0, 0, 0, 1);
        this.appearance.setEmission(1.0, 0.9, 0.4, 1.0);
        this.appearance.setShininess(1);
    }

    /**
     * Returns the sun's world-space position as [x, y, z]
     * Used to align the directional light with the sun's visual position
     */
    getPosition() {
        const x = this.distance * Math.cos(this.elevation) * Math.cos(this.azimuth);
        const y = this.distance * Math.sin(this.elevation);
        const z = this.distance * Math.cos(this.elevation) * Math.sin(this.azimuth);
        return [x, y, z];
    }

    display() {
        const [x, y, z] = this.getPosition();

        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.scale(this.radius, this.radius, this.radius);
        this.appearance.apply();
        this.sphere.display();
        this.scene.popMatrix();
    }
}
