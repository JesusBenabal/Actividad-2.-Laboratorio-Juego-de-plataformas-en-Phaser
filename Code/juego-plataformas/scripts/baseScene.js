//Importación de las clases  "Personaje1" y "Objetos" a la clase "EscenaBase" desde los archivos "characters.js" y "items.js"
import Personaje1 from './characters.js';
import Objetos from './items.js';

//Creación y exportación de la clase "EscenaBase"
export default class EscenaBase extends Phaser.Scene {

    //Constructor de la clase "EscenaBase"
    constructor() {

        //Llama al constructor
        super({key: 'EscenaBase'});
    }
    
    //Método "preload" para la carga de assets
    preload() {
        this.load.image('tileSheet', 'assets/tiles.png');   //Carga la imagen "tiles.png" de la carpeta assets y le pone la etiqueta "tileSheet"
        this.load.tilemapTiledJSON('map', 'assets/mapa.json');  //Carga el mapa "mapa.json" de la carpeta assets y le pone la etiqueta "map"
        this.load.spritesheet('character', 'assets/characterSpriteSheet.png', {  //Carga la hoja de sprite "characterSpriteSheet.png" de la carpeta assets y le pone la etiqueta "character"
            frameWidth: 128,    //Corta la hoja de sprite cada 128px de ancho
            frameHeigth: 128,   //Corta la hoja de sprite cada 128px de alto
            spacing: 1,  //Corta la hoja de sprite respetando 1px entre cada corte de 128px
            margin: 0   //Corta la hoja de sprite desde el pixel 0, ignora márgenes
        });
        this.load.image('item', 'assets/item.png');  //Carga la imagen "item.png" de la carpeta assets y le pone la etiqueta "item"
        this.load.image('door', 'assets/door.png');  //Carga la imagen "door.png" de la carpeta assets y le pone la etiqueta "door"
    }

    //Método "create" para la creación de todos los elementos base del juego
    create() {

        //Creación de la animación de andar del perosnaje
        this.anims.create({
            key:'walk',     //Asigna la clave "walk" a la animación de andar
            frames: this.anims.generateFrameNumbers('character', {start: 16, end: 17}),  //La animación de andar del personaje usa los frames 16 y 17, empieza en el frame 16 y termina en el frame 17
            frameRate: 10,  //Velocidad de reproducción de los frames, valor "10"
            repeat: -1,     //Repetición de los frames de la animación, "-1" para que sea un bucle infinito
        });

        //Creación de la animación de saltar del personaje
        this.anims.create({
            key: 'jump',    //Asigna la clave "jump" a la animación de saltar
            frames: this.anims.generateFrameNumbers('character', {start: 15, end: 15,}),  //La animación de saltar del personaje usa el frame 15, empieza en el frame 15 y termina en el frame 15
        });

        //Creación de la instancia del mapa
        this.map = this.make.tilemap({key: 'map'});
        
        //Creación de la instancia del archivo tiles
        this.tile = this.map.addTilesetImage('spritesheet-tiles-default_original', 'tileSheet', 64, 64, 0, 1);
        
        //Creación de la instancia de las plataformas hechas en el mapa
        this.platform = this.map.createLayer('mapaPlataformas', this.tile, 0, 0);

        //Creación del texto de victoria al ganar el juego
        this.win = this.add.text(300, 600, 'HAS GANADO', {  //Añade el texto en las coordenadas X e Y, y escribe el mensaje "HAS GANADO"
            font: '200px Arial',    //Tamaño y fuente del mensaje de victoria
            backgroundColor: '#FFFFFF',     //Color de fondo del mensaje de victoria
            fill: '#000000',    //Color de fuente del mensaje de victoria
        });

        //Mensaje de victoria no visible por defecto
        this.win.setVisible(false);

        //Creación de la variable contador a 0 por defecto para el contador de recolección de objetos
        this.counter = 0;

        //Creación del texto de los objetos recogidos durante el juego para el contador de recolección de objetos
        this.textCounter = this.add.text(65, 55, 'Llaves: 0', {     //Añade el texto en las coordenadas X e Y, y escribe el mensaje "Llaves: 0"
            font: '80px Arial',     //Tamaño y fuente del texto de los objetos recogidos
            fill: '#000000',    //Color de fuente del texto de los objetos recogidos
        });

        //Creación de la instancia del personaje, crea al personaje en las coordenadas X e Y
        this.character = new Personaje1(this, 130, 1000);

        //Colisión de las plataformas activa para que no haya superposición de elementos
        this.platform.setCollisionByExclusion(-1, true);

        //Rebote del personaje con los bordes de la zona de juego para que no se salga
        this.character.setCollideWorldBounds(true);

        //Colisión entre las plataformas y paredes, y el personaje activa, el personaje se choca con las paredes y plataformas, no hay superposición ni las atraviesa
        this.physics.add.collider(this.character, this.platform);

        //Creación de la instancia del objeto puerta, crea el objeto en las coordenadas X e Y
        this.door = new Objetos(this, 1250, 95, 'door')

        //Creación de la instancia del objeto llave1, crea el objeto en las coordenadas X e Y
        this.item1 = new Objetos(this, 1820, 410, 'item');

        //Creación de la instancia del objeto llave2, crea el objeto en las coordenadas X e Y
        this.item2 = new Objetos(this, 350, 250, 'item');

        //Creación de la instancia del objeto llave3, crea el objeto en las coordenadas X e Y
        this.item3 = new Objetos(this, 1560, 1180, 'item');

        //Recolección del objeto llave1 al tocarse o superposnerse con el personaje
        this.physics.add.overlap(this.character, this.item1, (character, item1) => {
            item1.destroy();    //Destrucción el objeto llave1 al tocarse con el personaje
            this.counter++;     //Aumenta en 1 el valor del contador de objetos recogidos
            this.textCounter.setText('Llaves: ' + this.counter);    //Actualiza el texto del contador de objetos recogidos

            //Condición de victoria del juego activa al llegar el contador a 3, es decir, se recogen los tres objetos llave
            if (this.counter == 3) {
                this.physics.add.overlap(this.character, this.door, (character, door) => {   
                    door.destroy();     //Destrucción del objeto puerta al tocarse con el personaje, simula que se abre la puerta
                    this.win.setVisible(true);  //Mensaje de victoria visible, has ganado
                });
            }
        });
        
        //Igual que la recolección del objeto llave1, pero del objeto llave2
        this.physics.add.overlap(this.character, this.item2, (character, item2) => {
            item2.destroy();
            this.counter++;
            this.textCounter.setText('Llaves: ' + this.counter);

            if (this.counter == 3) {
                this.physics.add.overlap(this.character, this.door, (character, door) => {
                    door.destroy();
                    this.win.setVisible(true);
                });
            }
        });

        //Igual que la recolección del objeto llave1, pero del objeto llave3
        this.physics.add.overlap(this.character, this.item3, (character, item3) => {
            item3.destroy();
            this.counter++;
            this.textCounter.setText('Llaves: ' + this.counter);

            if (this.counter == 3) {
                this.physics.add.overlap(this.character, this.door, (character, door) => {
                    door.destroy();
                    this.win.setVisible(true);
                });
            }
        });
    }

    //Método "update" que está continuamente actualizándose
    update() {

        //Condición para que mientras no se muestre el mensaje de victoria del juego, es decir, la partida sigue en curso, el personaje se pueda seguir moviendo
        if (this.win.visible === false) {
            this.character.update();    //Llamada al método "update" del personaje
        }
        else {
            this.character.anims.stop();    //Si el mensaje de victoria es visible, las animaciones del personaje se paran
        }
    }
}
