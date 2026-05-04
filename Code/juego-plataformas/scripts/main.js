//Importación de la clase "EscenaBase" al archivo "main.js" desde el archivo "baseScene.js"
import EscenaBase from './baseScene.js';

//Configuración general del juego
const config = {
    type: Phaser.AUTO,
    width: 1920,    //Ancho en el que se visualiza el mapa del juego
    height: 1280,   //Alto en el que se visualiza el mapa del juego
    backgroundColor: '#a4d2f3',  //Color de fondo del juego
    physics: {
        default: 'arcade',  //Físicas tipo arcade
        arcade: {
            gravity: {y: 600},  //Gravedad en el eje Y
            debug: false,   //Visualización de la depuración, solo está en "true" (manualmente) para las pruebas y programación
        }
    },
    scene: [EscenaBase]
};

//Creación del juego con la configuración general
const game = new Phaser.Game(config);