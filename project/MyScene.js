import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture, CGFshader } from "../lib/CGF.js";

import { MySky } from './objects/MySky.js';
import { MySun } from './objects/MySun.js';
import { MyTerrain } from './objects/MyTerrain.js';
import { ScatterManager } from './objects/ScatterManager.js';
import { MyPathway } from './objects/MyPathway.js';
import { MyGrassPatch } from './objects/MyGrassPatch.js';
import { MyFlower } from './objects/MyFlower.js';
import { TreeManager } from './objects/TreeManager.js';
import { MyBarn } from './objects/MyBarn.js';
import { MyWagon } from './objects/MyWagon.js';
import { MyBaleArea } from './objects/MyBaleArea.js';
import { MyHayBale } from './objects/MyHayBale.js';
import { MyHorse } from './objects/MyHorse.js';
import { MyArrow } from './objects/MyArrow.js';
import { MyCone } from '../tp3/MyCone.js';
import { MyPyramid } from '../tp3/MyPyramid.js';


export class MyScene extends CGFscene {
    constructor() {
        super();
    }

    init(application) {
        super.init(application);

        this.initCameras();
        this.initLights();

        this.gl.clearColor(0.0, 0.0, 0.0, 1.0);
        this.gl.clearDepth(100.0);

        this.gl.enable(this.gl.DEPTH_TEST);
        this.gl.depthFunc(this.gl.LEQUAL);

        this.enableTextures(true);


        this.axis = new CGFaxis(this);

        this.sky = new MySky(this);
        this.sun = new MySun(this, 3, Math.PI / 2.01, Math.PI / 4, 36);

        this.terrain = new MyTerrain(this, 400, 150);
        this.pathway = new MyPathway(this, this.terrain, 3, 20);
        this.scatter = new ScatterManager(this, this.terrain, 45, 110);
        this.trees = new TreeManager(this, this.terrain, 12, 120);
        
        // Barn
        this.barn = new MyBarn(this, 20, 12, 24);
        this.barnX = 35;
        this.barnZ = -30;
        this.barnY = this.terrain.getHeight(this.barnX, this.barnZ);
        if (isNaN(this.barnY)) this.barnY = 0;

        // Shared horse OBJ used both by the wagon and the standalone horse display.
        this.horse = new MyHorse(this);

        this.wagon = new MyWagon(this, {
            horseModel: this.horse.model,
            horseMaterial: this.horse.material,
            horseScale: 1.4,
            horseScaleY: 1.8,
            horseOffset: [0, 0.05, -0.8],
            horsePairOffsetX: 0.7
        });
        const barnYaw = -Math.PI / 6;
        const barnForwardX = Math.sin(barnYaw);
        const barnForwardZ = Math.cos(barnYaw);
        const baleOffset = this.barn.d * 0.65;
        this.baleX = this.barnX + barnForwardX * baleOffset;
        this.baleZ = this.barnZ + barnForwardZ * baleOffset;
        this.baleY = this.terrain.getHeight(this.baleX, this.baleZ);
        if (isNaN(this.baleY)) this.baleY = 0;

        this.wagonX = this.baleX + barnForwardX * 1.2;
        this.wagonZ = this.baleZ + barnForwardZ * 1.2;
        this.wagonY = this.terrain.getHeight(this.wagonX, this.wagonZ);
        if (isNaN(this.wagonY)) this.wagonY = 0;

        this.hayBaleModel = new MyHayBale(this, this.wagon.unitBox);
        
        // Aim the camera toward the wagon/horse so it is immediately visible.
        this.camera.setTarget(vec3.fromValues(this.wagonX, this.wagonY + 1.0, this.wagonZ));

        this.baleArea = new MyBaleArea(this, 9.0, 50);
        this.hayBales = [];
        this.droppedBales = [];
        this.wagonLoad = 0;
        this.wagonCapacity = 2;
        this.pickupRadius = 3.5;

        this.arrow = new MyArrow(
            this,
            new MyPyramid(this, 4, 1),
            new MyCone(this, 12, 1)
        );


        this.initHayBales(10, 120);

        this.initGrassShader();
        this.initGrass();
        this.flowers = [];
        this.initFlowers()

        this.displayNormals = false;
        this.displaySun = false;
        this.displayPathway = false;
        this.showClouds = true;
        this.showGrass = false;
        this.showTrees = false;
        this.showBarn = false;
        this.showWagon = false;
        this.showHorse = false;
        this.showBaleArea = false;

        this.keys = {};
        this.keyLatch = {};

        this.wagonAngle = barnYaw;
        this.wagonSpeed = 0;
        this.wagonSteer = 0;

        this.maxSpeed = 0.30;
        this.acceleration = 0.01;
        this.brake = 0.01;
        this.friction = 0.96;

        this.hp = 100;
        this.hpMax = 100;
        this.hpDecayPerSec = 1;
        this.hpPickupGain = 5;
        this.hpDropGain = 15;
        this.lastHpUpdateTime = null;
        this.collisionActive = false;
        this.wagonCollisionRadius = 1.6;
        this.horseCollisionRadius = 1.2;
        this.rockBaseRadius = 0.7;
        this.barnCollisionRadius = Math.max(this.barn.w, this.barn.d) * 0.55;


        this.currentHP = this.hp;
        this.instantDamage = 0;
        this.instantHeal = 0;
        this.totalBalesDropped = 0;
        this.score = 0;
        this.gameStartTime = null;
        

        this.initHpDisplay();

        this.setUpdatePeriod(16);
        

        this._startTime = Date.now(); //for grass shader
    }

    initHpDisplay() {
        const hud = document.createElement('div');
        hud.id = 'hp-display';
        hud.style.position = 'fixed';
        hud.style.top = '12px';
        hud.style.left = '12px';
        hud.style.padding = '6px 10px';
        hud.style.background = 'rgba(0, 0, 0, 0.55)';
        hud.style.color = '#ffffff';
        hud.style.fontFamily = 'Verdana, Geneva, sans-serif';
        hud.style.fontSize = '14px';
        hud.style.letterSpacing = '0.5px';
        hud.style.borderRadius = '4px';
        hud.style.zIndex = '10';
        document.body.appendChild(hud);
        this.hpDisplay = hud;
        this.updateHpDisplay();
    }

    updateHpDisplay() {
        if (!this.hpDisplay) return;
        this.hpDisplay.textContent = `HP: ${Math.round(this.hp)}`;
    }

    applyHpDelta(delta) {
        const next = this.hp + delta;
        this.hp = Math.max(0, Math.min(this.hpMax, next));
        this.updateHpDisplay();
    }

    updateHpDecay(t) {
        if (this.lastHpUpdateTime === null) {
            this.lastHpUpdateTime = t;
            return;
        }
        const dt = Math.max(0, (t - this.lastHpUpdateTime) / 1000);
        if (dt > 0) {
            this.applyHpDelta(-this.hpDecayPerSec * dt);
            this.lastHpUpdateTime = t;
        }
    }

    getHorseWorldPositions() {
        const positions = [];
        const baseZ = this.wagon.bedLength / 2 + this.wagon.tongueLength + 1.0 + this.wagon.horseOffset[2];
        const offsets = this.wagon.horsePairOffsetX
            ? [-this.wagon.horsePairOffsetX, this.wagon.horsePairOffsetX]
            : [0];

        const cosA = Math.cos(this.wagonAngle);
        const sinA = Math.sin(this.wagonAngle);

        for (const offsetX of offsets) {
            const localX = this.wagon.horseOffset[0] + offsetX;
            const localZ = baseZ;
            const worldX = this.wagonX + localX * cosA + localZ * sinA;
            const worldZ = this.wagonZ - localX * sinA + localZ * cosA;
            positions.push([worldX, worldZ]);
        }

        return positions;
    }

    hasRockCollisionAt(x, z, radius) {
        for (const rock of this.scatter.rocks) {
            const dx = x - rock.x;
            const dz = z - rock.z;
            const rockRadius = this.rockBaseRadius * Math.max(rock.scaleX, rock.scaleZ);
            const total = radius + rockRadius;
            if (dx * dx + dz * dz <= total * total) return true;
        }
        return false;
    }

    hasBarnCollisionAt(x, z, radius) {
        const dx = x - this.barnX;
        const dz = z - this.barnZ;
        const total = radius + this.barnCollisionRadius;
        return dx * dx + dz * dz <= total * total;
    }

    initHayBales(count, areaSize) {
        const half = areaSize / 2;
        const minDistSq = (this.baleArea.radius + 1.5) ** 2;
        let created = 0;
        let guard = 0;

        while (created < count && guard < count * 20) {
            guard++;
            const x = Math.random() * areaSize - half;
            const z = Math.random() * areaSize - half;
            const dx = x - this.baleX;
            const dz = z - this.baleZ;

            if (dx * dx + dz * dz <= minDistSq) continue;

            let y = this.terrain.getHeight(x, z);
            if (isNaN(y)) y = 0;

            this.hayBales.push({
                x,
                y,
                z,
                rotation: Math.random() * Math.PI * 2,
                scale: 1.8 + Math.random() * 0.6,
                picked: false
            });
            created++;
        }
    }

    isInsideBaleArea(x, z) {
        const dx = x - this.baleX;
        const dz = z - this.baleZ;
        return Math.sqrt(dx * dx + dz * dz) <= this.baleArea.radius;
    }

    initGrassShader() {
        this.grassShader = new CGFshader(
            this.gl,
            'shaders/grass.vert',
            'shaders/grass.frag'
        );

        // Static wind uniforms (patches override base/tip colors when displayed)
        this.grassShader.setUniformsValues({
            uWindStrength: 1.0,
            uWindDir:      [Math.cos(0.4), Math.sin(0.4)],
            uTime:         0.0,
            // defaults — overridden per patch in displayGrass()
            uBaseColor:    [0.15, 0.40, 0.08, 1.0],
            uTipColor:     [0.40, 0.80, 0.20, 1.0],
        });
    }


    initGrass() {
        this.grassPatches = [];
        this.patchPositions = [];

        const radius = 60;        // half of 120
        const patchSize = 2;
        const step = patchSize;

        for (let x = -radius; x < radius; x += step) {
            for (let z = -radius; z < radius; z += step) {
                const ox = (Math.random() - 0.5) * step * 0.5;
                const oz = (Math.random() - 0.5) * step * 0.5;
                const px = x + step / 2 + ox;
                const pz = z + step / 2 + oz;

                // Skip patches outside the circular terrain
                if (px * px + pz * pz > radius * radius) continue;

                const py = this.terrain.getHeight(px, pz);
                const dead = Math.random() < 0.3;

                this.grassPatches.push(new MyGrassPatch(this, 30, patchSize, dead));
                this.patchPositions.push([px, py, pz]);
            }
        }
    }

    initFlowers(){

        const flowerPalette = [
            { petalColor: [1.0, 0.2, 0.2], centerColor: [1.0, 1.0, 0.0], numPetals: 6 },  // red
            { petalColor: [0.8, 0.3, 1.0], centerColor: [1.0, 1.0, 0.8], numPetals: 5 },  // purple
            { petalColor: [1.0, 1.0, 0.3], centerColor: [0.9, 0.6, 0.1], numPetals: 8 },  // yellow
            { petalColor: [1.0, 0.5, 0.1], centerColor: [0.8, 0.2, 0.0], numPetals: 5 },  // orange
            { petalColor: [1.0, 0.7, 0.8], centerColor: [1.0, 1.0, 1.0], numPetals: 7 },  // pink
        ];

        
        this.flowerTransforms = [];

        const radius = 60;
        const numFlowers = 100;  

        for (let i = 0; i < numFlowers; i++) {
            // Uniform random point in a circle
            const r   = radius * Math.sqrt(Math.random());
            const ang = Math.random() * Math.PI * 2;
            const px  = r * Math.cos(ang);
            const pz  = r * Math.sin(ang);
            const py = this.terrain.getHeight(px, pz) + 0.05; //offset to mske sure
            const ry  = Math.random() * Math.PI * 2;

            const type = flowerPalette[Math.floor(Math.random() * flowerPalette.length)];

            this.flowers.push(new MyFlower(this, {
                ...type,
                petalSize:  0.2  + Math.random() * 0.25,   // was 0.08 + 0.12
                stemHeight: 0.5  + Math.random() * 0.7,    // was 0.25 + 0.4
                scale:      0.5  + Math.random() * 1.0,    // was 0.8  + 0.6
                numPetals:  type.numPetals + Math.floor(Math.random() * 3) - 1,  // ±1 petal variation
            }));
            this.flowerTransforms.push([
                px, py, pz,
                Math.random() * Math.PI * 2,                        // y rotation
                Math.PI / 4 + Math.random() * (Math.PI / 4),       // tilt: 45° to 90° from horizontal
                Math.random() * Math.PI * 2,                        // tiltDir
            ]);
        }
    }

    initLights() {
        this.setGlobalAmbientLight(0.55, 0.55, 0.55, 1.0);

        this.lights[0].setPosition(30, 80, 40, 0);
        this.lights[0].setAmbient(0.25, 0.25, 0.25, 1.0);
        this.lights[0].setDiffuse(1.0, 0.95, 0.75, 1.0);
        this.lights[0].setSpecular(0.4, 0.4, 0.3, 1.0);
        this.lights[0].enable();
        this.lights[0].update();
    }

    initCameras() {
        this.camera = new CGFcamera(
            0.7,
            0.1,
            500,
            vec3.fromValues(0, 18, 55),
            vec3.fromValues(0, 0, 0)
        );
    }

    setDefaultAppearance() {
        this.setAmbient(1, 1, 1, 1.0);
        this.setDiffuse(1, 1, 1, 1.0);
        this.setSpecular(1, 1, 1, 1.0);
        this.setShininess(10.0);
    }

    displayGrass() {
        const t = (Date.now() - this._startTime) / 1000.0;

        this.setActiveShader(this.grassShader);
        this.grassShader.setUniformsValues({ uTime: t });

        for (let i = 0; i < this.grassPatches.length; i++) {
            const patch      = this.grassPatches[i];
            const [x, y, z]  = this.patchPositions[i];

            // Push per-patch colors so the shader gets the right palette
            if (patch.dead) {
                this.grassShader.setUniformsValues({
                    uBaseColor: [0.35, 0.28, 0.08, 1.0],
                    uTipColor:  [0.60, 0.50, 0.18, 1.0],
                });
            } else {
                this.grassShader.setUniformsValues({
                    uBaseColor: [0.15, 0.40, 0.08, 1.0],
                    uTipColor:  [0.40, 0.80, 0.20, 1.0],
                });
            }

            this.pushMatrix();
            this.translate(x, y, z);
            patch.display();
            this.popMatrix();
        }

        this.setActiveShader(this.defaultShader);
    }


    displayFlowers() {
        for (let i = 0; i < this.flowers.length; i++) {
            const [x, y, z, ry, tilt, tiltDir] = this.flowerTransforms[i];
            this.pushMatrix();
            this.translate(x, y, z);
            this.rotate(ry, 0, 1, 0);
            this.flowers[i].display(tilt, tiltDir);
            this.popMatrix();
        }
    }

    update(t) {
        // if (!this.keys) return;

        // this.updateHpDecay(t);


        if (this.gameStartTime === null) this.gameStartTime = t;
        this.score = Math.floor((t - this.gameStartTime) / 1000);
        this.currentHP = Math.round(this.hp);
            
        if (this.keys["KeyW"]) {
            this.wagonSpeed += this.acceleration;
        }
    
        if (this.keys["KeyS"]) {
            this.wagonSpeed -= this.brake;
        }
    
        if (this.keys["KeyA"]) {
            this.wagonSteer += 0.08;
        }
    
        if (this.keys["KeyD"]) {
            this.wagonSteer -= 0.08;
        }
    
        this.wagonSpeed = Math.max(0, Math.min(this.wagonSpeed, this.maxSpeed));
        this.wagonSteer = Math.max(-0.5, Math.min(this.wagonSteer, 0.5));
    
        this.wagonAngle += this.wagonSteer * this.wagonSpeed * 0.2;
    
        this.wagonX += Math.sin(this.wagonAngle) * this.wagonSpeed;
        this.wagonZ += Math.cos(this.wagonAngle) * this.wagonSpeed;
        this.wagonY = this.terrain.getHeight(this.wagonX, this.wagonZ);
        if (isNaN(this.wagonY)) this.wagonY = 0;

        // const barnDx = this.wagonX - this.barnX;
        // const barnDz = this.wagonZ - this.barnZ;
        // const barnDist = Math.sqrt(barnDx * barnDx + barnDz * barnDz);
        // const barnMinDist = this.barnCollisionRadius + this.wagonCollisionRadius;
        // if (barnDist < barnMinDist && barnDist > 0) {
        //     const push = barnMinDist / barnDist;
        //     this.wagonX = this.barnX + barnDx * push;
        //     this.wagonZ = this.barnZ + barnDz * push;
        //     this.wagonY = this.terrain.getHeight(this.wagonX, this.wagonZ);
        //     if (isNaN(this.wagonY)) this.wagonY = 0;
        //     this.wagonSpeed = 0;
        // }

        const horsePositions = this.getHorseWorldPositions();
        for (const [hx, hz] of horsePositions) {
            const horseDx = hx - this.barnX;
            const horseDz = hz - this.barnZ;
            const horseDist = Math.sqrt(horseDx * horseDx + horseDz * horseDz);
            const horseMinDist = this.barnCollisionRadius + this.horseCollisionRadius;
            if (horseDist < horseMinDist && horseDist > 0) {
                const shift = (horseMinDist - horseDist) / horseDist;
                this.wagonX += horseDx * shift;
                this.wagonZ += horseDz * shift;
                this.wagonY = this.terrain.getHeight(this.wagonX, this.wagonZ);
                if (isNaN(this.wagonY)) this.wagonY = 0;
                this.wagonSpeed = 0;
                break;
            }
        }
    
        this.wagonSpeed *= this.friction;
        this.wagonSteer *= 0.90;

        if (typeof this.wagon.update === "function") {
            this.wagon.update(this.wagonSpeed, this.wagonSteer);
        }

        const pickupPressed = this.keys["KeyP"] && !this.keyLatch["KeyP"];
        const dropPressed = this.keys["KeyL"] && !this.keyLatch["KeyL"];

        if (pickupPressed) {
            this.keyLatch["KeyP"] = true;
            if (this.wagonLoad < this.wagonCapacity) {
                for (const bale of this.hayBales) {
                    if (bale.picked) continue;
                    const dx = this.wagonX - bale.x;
                    const dz = this.wagonZ - bale.z;
                    if (dx * dx + dz * dz <= this.pickupRadius * this.pickupRadius) {
                        bale.picked = true;
                        this.wagonLoad += 1;
                        this.instantHeal = this.hpPickupGain;
                        this.instantDamage = 0;
                        this.applyHpDelta(this.hpPickupGain);
                        break;
                    }
                }
            }
        }

        if (dropPressed) {
            this.keyLatch["KeyL"] = true;
            if (this.wagonLoad > 0 && this.isInsideBaleArea(this.wagonX, this.wagonZ)) {
                const jitterRadius = 1.0;
                const jitterAngle = Math.random() * Math.PI * 2;
                const jitterDist = 0.4 + Math.random() * jitterRadius;
                let dropX = this.wagonX + Math.cos(jitterAngle) * jitterDist;
                let dropZ = this.wagonZ + Math.sin(jitterAngle) * jitterDist;
                const dx = dropX - this.baleX;
                const dz = dropZ - this.baleZ;
                const dist = Math.sqrt(dx * dx + dz * dz);
                const maxDist = this.baleArea.radius - 0.6;
                if (dist > maxDist) {
                    const scale = maxDist / dist;
                    dropX = this.baleX + dx * scale;
                    dropZ = this.baleZ + dz * scale;
                }
                let dropY = this.terrain.getHeight(dropX, dropZ);
                if (isNaN(dropY)) dropY = this.wagonY;
                this.droppedBales.push({
                    x: dropX,
                    y: dropY,
                    z: dropZ,
                    rotation: this.wagonAngle,
                    scale: 2.0
                });
                this.wagonLoad -= 1;
                this.instantDamage = 0;
                this.totalBalesDropped += 1;
                this.instantHeal = this.totalBalesDropped * this.hpDropGain;
                this.applyHpDelta(this.hpDropGain);
            }
        }

        if (this.hp > 0) {
            const wagonHitRock = this.hasRockCollisionAt(this.wagonX, this.wagonZ, this.wagonCollisionRadius);
            const wagonHitBarn = this.hasBarnCollisionAt(this.wagonX, this.wagonZ, this.wagonCollisionRadius);

            let horseHit = false;
            if (this.showHorse) {
                const horsePositions = this.getHorseWorldPositions();
                for (const [hx, hz] of horsePositions) {
                    if (this.hasRockCollisionAt(hx, hz, this.horseCollisionRadius) ||
                        this.hasBarnCollisionAt(hx, hz, this.horseCollisionRadius)) {
                        horseHit = true;
                        break;
                    }
                }
            }

            const collisionNow = wagonHitRock || wagonHitBarn || horseHit;
            if (collisionNow && !this.collisionActive) {
                this.instantDamage += 3;
                this.applyHpDelta(-this.instantDamage);
                this.applyHpDelta(-3); // Collision damage
            }
            this.collisionActive = collisionNow;
        }

        if (!this.keys["KeyP"]) this.keyLatch["KeyP"] = false;
        if (!this.keys["KeyL"]) this.keyLatch["KeyL"] = false;

        this.sky.update(t)
    }

    display() {
        this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    
        this.updateProjectionMatrix();
        this.loadIdentity();
        this.applyViewMatrix();
    
        this.setDefaultAppearance();
    
        const sunPos = this.sun.getPosition();
        this.lights[0].setPosition(sunPos[0], sunPos[1], sunPos[2], 0);
        this.lights[0].update();

        //this.sky.update(this.lastFrameTime);

        if (this.showClouds) {
            this.sky.display();
        }
        this.terrain.display();
        if (this.displayPathway) {
            this.pathway.display();
        }
        this.scatter.display();
        
        if (this.showTrees)     this.trees.display();
    
        if (this.showBarn) {
            this.pushMatrix();
            this.translate(this.barnX, this.barnY, this.barnZ);
            this.rotate(-Math.PI / 6, 0, 1, 0);
            this.barn.display();
            this.popMatrix();
        }
    
        if (this.showBaleArea) {
            const dx = this.wagonX - this.baleX;
            const dz = this.wagonZ - this.baleZ;
            const intersects = Math.sqrt(dx * dx + dz * dz) <= this.baleArea.radius;
            this.baleArea.setActive(intersects);
    
            this.pushMatrix();
            this.translate(this.baleX, this.baleY + 0.03, this.baleZ);
            this.baleArea.display();
            this.popMatrix();
        }
    
        if (this.showWagon) {
            this.pushMatrix();
            this.translate(this.wagonX, this.wagonY, this.wagonZ);
            this.rotate(this.wagonAngle, 0, 1, 0);
            this.wagon.showHorse = this.showHorse;
            this.wagon.display();
    
            if (this.wagonLoad > 0) {
                const bedFloor = this.wagon.wheelRadius + 0.4;
                const offsets = [
                    [0.0, 0.2, 0.6],
                    [0.0, 0.2, -0.6]
                ];
                for (let i = 0; i < this.wagonLoad; i++) {
                    const [ox, oy, oz] = offsets[i] ?? [0, 0.2, -0.2];
                    this.pushMatrix();
                    this.translate(ox, bedFloor + this.wagon.bedHeight + oy, oz);
                    this.rotate(Math.PI / 10, 0, 1, 0);
                    this.scale(2.2, 2.2, 2.2);
                    this.hayBaleModel.display();
                    this.popMatrix();
                }
            }
            this.popMatrix();
        }
    
        this.pushMatrix();

        this.translate(
            this.baleX,
            this.baleY + 1.0,
            this.baleZ
        );

        this.rotate(Math.PI / 8, 0, 1, 0);
        this.scale(2.5, 2.5, 2.5);

        this.hayBaleModel.display();

        this.popMatrix();
        
        for (const bale of this.hayBales) {
            if (bale.picked) continue;
            //bale
            this.pushMatrix();
            this.translate(bale.x, bale.y + 0.9, bale.z);
            this.rotate(bale.rotation, 0, 1, 0);
            this.scale(bale.scale, bale.scale, bale.scale);
            this.hayBaleModel.display();
            this.popMatrix();
            //arrow
            const floatOffset = Math.sin(performance.now() * 0.003 + bale.x) * 0.4;
            this.pushMatrix();
            this.translate(bale.x, bale.y + 7.5 + floatOffset, bale.z);
            this.scale(1.5, 1.5, 1.5);
            this.arrow.display();
            this.popMatrix();

        }
        for (const bale of this.droppedBales) {
            this.pushMatrix();
            this.translate(bale.x, bale.y + 0.9, bale.z);
            this.rotate(bale.rotation, 0, 1, 0);
            this.scale(bale.scale, bale.scale, bale.scale);
            this.hayBaleModel.display();
            this.popMatrix();
        }
    
        this.axis.display();

        if (this.displaySun) {
            this.sun.display();
        }

        if (this.showGrass) {
            this.displayGrass();
        }
        this.displayFlowers()
    }
}