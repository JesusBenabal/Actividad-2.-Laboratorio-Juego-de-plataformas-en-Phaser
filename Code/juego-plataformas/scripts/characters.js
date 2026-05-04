//Creación y exportación de la clase "Personaje1"
export default class Personaje1 extends Phaser.Physics.Arcade.Sprite {

    //Constructor de la clase "Personaje1"
    constructor(scene, x, y) {

        //Llama al constructor, 'character' es la clave de la hoja de sprite cargada en el preload de la clase "EscenaBase"
        super(scene, x, y, 'character');

        //Guarda una referencia a la escena donde se crea el personaje
        this.scene = scene;

        //Añade la hoja de sprite del personaje a la escena
        this.scene.add.existing(this);

        //Añade las físicas al personaje de la escena
        this.scene.physics.add.existing(this);

        //Detección de las flechas del teclado
        this.cursors = this.scene.input.keyboard.createCursorKeys();
    }

    //Método "update" para el movimiento del personaje que está continuamente actualizándose
    update() {

        //Variable "velocity" constante a valor "200", velocidad del jugador
        const velocity = 200;

        //Movimiento del personaje hacia la izquierda si está pulsada la flecha izquierda
        if(this.cursors.left.isDown) {
            this.setVelocityX(-velocity);   //Activación de la velocidad en el eje X, pero negativa para que vaya a la izquierda
            this.anims.play('walk', true);  //Activación de la animación de andar "walk"
        }

        //Movimiento del personaje hacia la derecha si está pulsada la flecha derecha
        else if(this.cursors.right.isDown) {
            this.setVelocityX(velocity);    //Activación de la velocidad en el eje X, pero positiva para que vaya a la derecha
            this.anims.play('walk', true);  //Activación de la animación de andar "walk"
        }

        //Restricción de movimiento del personaje hacia la izquierda o derecha si no se pulsan esas flechas
        else {
            this.setVelocityX(0);   //El personaje no sigue avanzando en esas direcciones, la velocidad es 0
            this.anims.stop();  //No hay animación del personaje y no anda en el sitio
        }
        
        //Salto del personaje si se pulsa la flecha arriba y el personaje estaba en el suelo
        if(this.cursors.up.isDown && this.body.blocked.down) {
            this.setVelocityY(-600);    //Activación de la velocidad en el eje Y, pero negativa para que venza la gravedad y vaya hacia arriba
            this.anims.play('jump', true);  //Activación de la animación de saltar "jump"
        }

        //Movimiento del personaje hacia abajo si está pulsada la flecha abajo
        else if(this.cursors.down.isDown) {
            this.setVelocityY(velocity);    //Activación de la velocidad en el eje Y, pero positiva para que vaya hacia abajo
        }
    }
}
