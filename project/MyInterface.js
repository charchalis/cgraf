
import {CGFinterface, dat} from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
		// call CGFinterface init
		super.init(application);
		
		// init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
		this.gui = new dat.GUI();

		//this.gui.add(this.scene, 'selectedObject', this.scene.objectList).onChange(this.scene.onSelectedObjectChanged.bind(this.scene)).name('Object Type');
		this.gui.add(this.scene, 'displayNormals').name("Display normals");
		this.gui.add(this.scene, 'displaySun').name("Display sun");
		this.gui.add(this.scene, 'displayPathway').name("Display pathway");
		this.gui.add(this.scene, 'showClouds').name("Display clouds");
		this.gui.add(this.scene, 'showGrass').name("Display grass");
		this.gui.add(this.scene, 'showTrees').name("Display trees");
		this.gui.add(this.scene, 'showBarn').name("Display barn");
		this.gui.add(this.scene, 'showWagon').name("Display wagon");
		this.gui.add(this.scene, 'showHorse').name("Display horse");
		this.gui.add(this.scene, 'showBaleArea').name("Display bale area");
		this.gui.add(this.scene, 'currentHP', 0, 100).name("Current HP").listen();
		this.gui.add(this.scene, 'instantDamage', 0, 50).name("Damage").listen();
		this.gui.add(this.scene, 'instantHeal', 0, 100).name("Health restored").listen();
		this.gui.add(this.scene, 'totalBalesDropped', 0, 50).step(1).name("Bales dropped").listen();
		this.gui.add(this.scene, 'score', 0, 999).step(1).name("Score").listen();
		return true;
	};

	processKeyDown(event) {
		if (this.scene && this.scene.keys) {
			this.scene.keys[event.code] = true;
		}
	}

	processKeyUp(event) {
		if (this.scene && this.scene.keys) {
			this.scene.keys[event.code] = false;
		}
	}
}
