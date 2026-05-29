import { MyTree } from './MyTree.js';

export class TreeManager {
    constructor(scene, terrain, amount = 12, areaSize = 100) {
        this.scene = scene;
        this.terrain = terrain;
        this.amount = amount;
        this.areaSize = areaSize;

        // Create a single tree model
        this.treeModel = new MyTree(scene, 0.4, 5, 2.5, 6);
        this.trees = [];

        this.generateTrees();
    }

    generateTrees() {
        const half = this.areaSize / 2;

        for (let i = 0; i < this.amount; i++) {
            let x = Math.random() * this.areaSize - half;
            let z = Math.random() * this.areaSize - half;

            let y = this.terrain.getHeight(x, z);

            if (isNaN(y)) y = 0;

            // Add some variation to trees
            const scale = 0.8 + Math.random() * 0.6;
            const rotation = Math.random() * Math.PI * 2;

            this.trees.push({
                x: x,
                y: y,
                z: z,
                rotation: rotation,
                scale: scale
            });
        }
    }

    display() {
        for (let tree of this.trees) {
            if (!isFinite(tree.x) || !isFinite(tree.y) || !isFinite(tree.z)) continue;

            this.scene.pushMatrix();

            this.scene.translate(tree.x, tree.y, tree.z);
            this.scene.rotate(tree.rotation, 0, 1, 0);
            this.scene.scale(tree.scale, tree.scale, tree.scale);

            this.treeModel.display();

            this.scene.popMatrix();
        }
    }
}
