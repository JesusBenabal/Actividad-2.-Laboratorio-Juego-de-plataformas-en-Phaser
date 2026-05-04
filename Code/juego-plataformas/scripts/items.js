//Creación y exportación de la clase "Objetos"
export default class Objetos extends Phaser.Physics.Arcade.Sprite {

    //Constructor de la clase "Objetos"
    constructor(scene, x, y, key) {

        //Llama al constructor, key distinguirá enter diferentes claves de los objetos distintos
        super(scene, x, y, key);

        //Guarda una referencia a la escena donde se crean los objetos
        this.scene = scene;

        //Añade la imagen de los objetos a la escena
        this.scene.add.existing(this);

        //Añade las físicas a los objetos de la escena
        this.scene.physics.add.existing(this, true);
    }
}
