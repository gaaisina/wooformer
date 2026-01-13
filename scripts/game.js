import { global } from "./global.js";
import { Dog } from "./gameObjects/dog.js";
import { BaseGameObject } from "./gameObjects/baseGameObject.js";
import { Platform } from "./gameObjects/platform.js";
import { Grass } from "./gameObjects/grass.js";
import { Bone } from "./gameObjects/bone.js";
import { Enemy } from "./gameObjects/enemy.js";
import { ScoreCounter } from "./gameObjects/scoreCounter.js";
import { LifeCounter } from "./gameObjects/lifeCounter.js";

function gameLoop(totalTime) {
    global.deltaTime = totalTime - global.previousTotalTime;
    global.previousTotalTime = totalTime;
    global.deltaTime /= 1000;


    global.ctx.clearRect(0, 0, global.canvas.width, global.canvas.height);

    for (let i = 0; i < global.allGameObjects.length; i++) {  
        let currentGameobject = global.allGameObjects[i];
        if (currentGameobject.active == false) {
            continue;
        }
        currentGameobject.storePreviousPosition();
        currentGameobject.update();
        global.checkCollisionWithAnyObject(currentGameobject);
        currentGameobject.draw();
    }

    requestAnimationFrame(gameLoop);
}

function setVelocity(eventInformation) {
    switch (eventInformation.key) {
        case "d":
            // if("d" && global.playerFigure.x < 500 ){
            global.playerFigure.xVelocity = 200;
            // global.worldScrollSpeed = 0;
            // } else {
            //     global.playerFigure.xVelocity = 0;
            //     // global.worldScrollSpeed = 100;
                
            // }
    
            break;
        case "a":
            // if("a" && global.playerFigure.x > 100 ){
            global.playerFigure.xVelocity = -200;
            // } else {
            //     global.playerFigure.xVelocity = 0;
            //     // global.worldScrollSpeed = -100;
            // }
            break;
        case "w":
            global.playerFigure.yVelocity = -2000
            break;
    }
}

function clearVelocity(eventInformation) {
    switch (eventInformation.key) {
        case "d":
           global.playerFigure.xVelocity = 0;
        //    global.worldScrollSpeed = 0;
            break;
        case "a":
            global.playerFigure.xVelocity = 0;
            // global.worldScrollSpeed = 0;

            break;
        case "w":
           
            break;
    }
}


function intializeGame() { 
    global.playerFigure = new Dog(50, 950, 30, 30);
    global.playerFigure.startX = global.playerFigure.x;
    global.playerFigure.startY = global.playerFigure.y;
    
    // global.playerFigure.useImagesAsSpritesheet(9, 4);
  
    let grassWidth = global.canvas.width;
    let grassHeight = global.canvas.height;
    let grassY  = global.playerFigure.y + global.playerFigure.height;
    let grass = new Grass(0, grassY, grassWidth, grassHeight);
    let platform = new Platform(300, grassY - 200, 100, 50);
   
    let platform2 = new Platform(600, grassY - 150, 50, 20);
    let platform3 = new Platform(800, grassY - 100, 50, 20);
    
    let platform5 = new Platform(1500, grassY - 200, 50, 20);
    let bone = new Bone(350, grassY - 300, 20, 20);
    let bone1 = new Bone(620, grassY - 180, 20, 20);
    let bone2 = new Bone(1010, grassY - 50, 20, 20);
    let bone3 = new Bone(1450, grassY - 300, 20, 20);
    let bone4 = new Bone(2000, grassY - 100, 20, 20);
    
    let enemy = new Enemy(1000, grassY - 50, 50, 50);
    let enemy1 = new Enemy(500, grassY - 50, 50, 50);

    let scoreBoard = new ScoreCounter(10, 50, 300, 100);
    scoreBoard.text = `Bones Collected:`
    scoreBoard.linkedPlayerObject = global.playerFigure;

    let lifeCount = new LifeCounter(10, 100, 300, 100);
    lifeCount.text = `Lives left:`
    lifeCount.linkedPlayerObject = global.playerFigure;
    
    
 
    
}

intializeGame();
requestAnimationFrame(gameLoop);
document.addEventListener("keyup", clearVelocity);
document.addEventListener("keydown", setVelocity);