import { CGFobject, CGFappearance, CGFshader } from '../../lib/CGF.js';

export class MyGrassPatch extends CGFobject {
    /**
     * @param {CGFscene} scene
     * @param {number}   numBlades    – number of grass blades
     * @param {number}   patchSize    – world-space side length of the patch
     * @param {boolean}  dead         – dead/dry grass palette
     * @param {object}   windOpts     – optional wind overrides
     *   windOpts.strength  {number}  0..1  (default 0.6)
     *   windOpts.dirAngle  {number}  radians in XZ plane (default 0.4)
     */
    constructor(scene, numBlades = 30, patchSize = 2, dead = false, windOpts = {}) {
        super(scene);
        this.dead      = dead;
        this.numBlades = numBlades;
        this.patchSize = patchSize;
 
        // Wind config
        this.windStrength = windOpts.strength  ?? 1.0;
        this.windAngle    = windOpts.dirAngle  ?? 0.4;   // radians
 
        this._startTime = Date.now();
 
        this.initBuffers();
    }
 
    initBuffers() {
        this.vertices  = [];
        this.indices   = [];
        this.normals   = [];
        this.texCoords = [];
 
        const segments = 5;
 
        for (let b = 0; b < this.numBlades; b++) {
            const baseWidth = this.dead ? 0.06 : 0.08;
            const height    = this.dead
                ? 0.3 + Math.random() * 0.3
                : 0.6 + Math.random() * 0.6;
            const lean    = this.dead
                ? 0.5 + Math.random() * 0.4
                : 0.3 + Math.random() * 0.3;
            const leanDir = Math.random() * Math.PI * 2;
            const scale   = 0.8 + Math.random() * 0.6;
 
            const tx = (Math.random() - 0.5) * this.patchSize;
            const tz = (Math.random() - 0.5) * this.patchSize;
 
            const ry    = Math.random() * Math.PI * 2;
            const cosRy = Math.cos(ry);
            const sinRy = Math.sin(ry);
 
            const vertexOffset = b * (segments + 1) * 2;
 
            for (let i = 0; i <= segments; i++) {
                const t     = i / segments;
                const width = baseWidth * scale * (1 - t);
                const curve = lean * t * t;
                const cx    = Math.cos(leanDir) * curve * scale;
                const cz    = Math.sin(leanDir) * curve * scale;
                const y     = height * scale * t;
 
                const lx = cx - width, lz = cz;
                const rx = cx + width, rz = cz;
 
                this.vertices.push(
                    lx * cosRy - lz * sinRy + tx,  y,  lx * sinRy + lz * cosRy + tz,
                    rx * cosRy - rz * sinRy + tx,  y,  rx * sinRy + rz * cosRy + tz,
                );
                this.normals.push(0, 0, 1,  0, 0, 1);
                // texCoord Y: 1 at base → 0 at tip (shader reads 1-Y as height)
                this.texCoords.push(0, 1 - t,  1, 1 - t);
            }
 
            for (let i = 0; i < segments; i++) {
                const bl = vertexOffset + i * 2;
                const br = bl + 1, tl = bl + 2, tr = bl + 3;
                this.indices.push(bl, br, tl,  br, tr, tl);   // front
                this.indices.push(tl, br, bl,  tl, tr, br);   // back
            }
        }
 
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
 
    
 
    display() {
        super.display();
    }
}
