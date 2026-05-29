import { MyRock } from './MyRock.js';

export class ScatterManager {
    constructor(scene, terrain, amount = 60, areaSize = 100) {
        this.scene = scene;
        this.terrain = terrain;
        this.amount = amount;
        this.areaSize = areaSize;

        this.rockModel = new MyRock(scene, 1, 12, 8);
        this.rocks = [];

        this.generateRocks();
    }

    generateRocks() {
        const half = this.areaSize / 2;
    
        for (let i = 0; i < this.amount; i++) {
            let x = Math.random() * this.areaSize - half;
            let z = Math.random() * this.areaSize - half;
    
            let y = this.terrain.getHeight(x, z);
    
            if (isNaN(y)) y = 0;
    
            this.rocks.push({
                x: x,
                y: y,
                z: z,
                rotation: Math.random() * Math.PI * 2,
                scaleX: 0.7 + Math.random() * 1.3,
                scaleY: 0.4 + Math.random() * 0.9,
                scaleZ: 0.7 + Math.random() * 1.3
            });
        }
    }

    display() {
        for (let rock of this.rocks) {
            if (!isFinite(rock.x) || !isFinite(rock.y) || !isFinite(rock.z)) continue;
    
            this.scene.pushMatrix();
    
            this.scene.translate(rock.x, rock.y + 0.3, rock.z);
            this.scene.rotate(rock.rotation, 0, 1, 0);
            this.scene.scale(rock.scaleX, rock.scaleY, rock.scaleZ);
    
            this.rockModel.display();
    
            this.scene.popMatrix();
        }
    }
}