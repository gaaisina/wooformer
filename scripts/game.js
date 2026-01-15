import { global } from "./global.js";
import { Dog } from "./gameObjects/dog.js";
import { BaseGameObject } from "./gameObjects/baseGameObject.js";
import { Platform } from "./gameObjects/platform.js";

import { Bone } from "./gameObjects/bone.js";
import { Enemy } from "./gameObjects/enemy.js";
import { ScoreCounter } from "./gameObjects/scoreCounter.js";
import { LifeCounter } from "./gameObjects/lifeCounter.js";
import { GameOver } from "./gameObjects/gameOver.js";
import { GameWon } from "./gameObjects/gameWon.js";
import { Menu } from "./gameObjects/menu.js";

let gameOverScreen = new GameOver(0, 0,global.canvas.width, global.canvas.height);
let gameWonScreen = new GameWon(0, 0,global.canvas.width, global.canvas.height);
let menuScreen = new Menu(0, 0,global.canvas.width, global.canvas.height);

function gameLoop(totalTime) {
    global.deltaTime = totalTime - global.previousTotalTime;
    global.previousTotalTime = totalTime;
    global.deltaTime /= 1000;

    
    global.ctx.clearRect(0, 0, global.canvas.width, global.canvas.height);

    switch (global.gameState){
        case global.STATES.MENU:
            menuScreen.draw();
            break;
        case global.STATES.PLAYING:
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
            break;

        case global.STATES.GAMEOVER:
            gameOverScreen.draw();
            break;

        case global.STATES.GAMEWON:
            gameWonScreen.draw();
            
            break;

    }

    requestAnimationFrame(gameLoop);
}


function resetGame() {
    global.allGameObjects = [];
    global.bonesCollected = 8;
    global.previousTotalTime = 0;
    global.deltaTime = 0;
    intializeGame();
    global.playerFigure.score = 0;
    global.playerFigure.LifeCounter = 3;

    global.playerFigure.startX = global.playerFigure.x;
    global.playerFigure.startY = global.playerFigure.y;



    for (let i = 0; i < global.allGameObjects.length; i++) {  
        let currentGameobject = global.allGameObjects[i];
            if (currentGameobject.name == "Bone") {
                global.allGameObjects[i].active = true;
            }
        }

    global.gameState = global.STATES.PLAYING;

}

function clickButtons(eventInformation) {
    const key = eventInformation.key;

    if(key === 'Enter') {
        if(global.gameState === global.STATES.MENU){
            resetGame();
        } 
    }
    if(key === ' ') {
        if(global.gameState === global.STATES.GAMEOVER || 
            global.gameState === global.STATES.GAMEWON
        ){
            global.gameState = global.STATES.MENU;;
        }
    }

}

function setVelocity(eventInformation) {
    // if were not playing, no movement
    if (global.gameState !== global.STATES.PLAYING) {
        return;
    }
    switch (eventInformation.key) {
        case "d":
            
            global.playerFigure.xVelocity = 200;
          
    
            break;
        case "a":
           
            global.playerFigure.xVelocity = -200;
            
            break;
        case "w":
            global.playerFigure.yVelocity = -1300;
            break;
    }

}

function clearVelocity(eventInformation) {
    switch (eventInformation.key) {
        case "d":
           global.playerFigure.xVelocity = 0;
      
            break;
        case "a":
            global.playerFigure.xVelocity = 0;
            

            break;
        case "w":

            break;
    }
}



let imagePathsDog = [];
let imagePathsBone = [];
let imagePathsPlatform = [];
let imagePathsEnemy = [];


function intializeGame() { 
  
    global.gameState = global.STATES.PLAYING;

    global.playerFigure = new Dog(30, 500, 30, 30);
    global.playerFigure.startX = global.playerFigure.x;
    global.playerFigure.startY = global.playerFigure.y;
    
    // global.playerFigure.useImagesAsSpritesheet(9, 4);
  
    let grassWidth = global.canvas.width;
    let grassY  = global.playerFigure.y + global.playerFigure.height;
    
    // new Grass(0, grassY, grassWidth, 50);
        // for (let y = 0; y < global.canvas.width; y + 50) {
        // // first loop goes through the outer arrays
        // // the second loop goes through the all elements of each array. Thats why we have outer at y, and inner at x
        //     let grass = new Platform(0, global.canvas.height-50, 50, 50);
        //     } 

        // if(Platform.x + Platform.width < global.canvas.width) {
        //     Platform.x += 50;
        //     let grass = new Platform(Platform.x, global.canvas.height-50, 50, 50);

        // }
    
    let grass = new Platform(0, global.canvas.height-50, grassWidth, 50);
    let platform = new Platform(90, grassY - 50, 100, 50);
    let bone = new Bone(130, grassY - 250, Bone.width, Bone.height);
    let bone1 = new Bone(210, grassY - 40, Bone.width, Bone.height);
    
    let enemy = new Enemy(200, grassY - 50, 40, 40);

    let platform1 = new Platform(250, grassY - 180, 100, 50);
    let platform2 = new Platform(425, grassY - 350, 50, 50);
    
    let platform3 = new Platform(550, grassY - 325, 50, 50);
    let bone2 = new Bone(280, grassY - 400, Bone.width, Bone.height);
    let bone3 = new Bone(560, grassY - 370, Bone.width, Bone.height);
    let bone4 = new Bone(425, grassY - 100, Bone.width, Bone.height);
    let enemy1 = new Enemy(480, grassY - 140, 40, 40);

    let platform4 = new Platform(400, grassY - 50, 50, 50);
    let platform5 = new Platform(450, grassY - 50, 50, 50);
    let platform6 = new Platform(700, grassY - 120, 50, 50);
    let platform7 = new Platform(880, grassY - 220, 50, 50);
    
    let bone5 = new Bone(850, grassY - 70, Bone.width, Bone.height);
    let platform8 = new Platform(930, grassY - 220, 50, 50);
    let platform9 = new Platform(1050, grassY - 360, 50, 50);
    let bone6 = new Bone(980, grassY - 400, Bone.width, Bone.height);
    let enemy2 = new Enemy(985, grassY - 40, 40, 40);
    let platform10 = new Platform(1150, grassY - 440, 50, 50);
    let bone7 = new Bone(1180, grassY - 470, Bone.width, Bone.height);

    

    let scoreBoard = new ScoreCounter(10, 50, 300, 100);
    scoreBoard.text = `Bones Collected:`
    scoreBoard.linkedPlayerObject = global.playerFigure;

    let lifeCount = new LifeCounter(10, 100, 300, 100);
    lifeCount.text = `Lives left:`
    lifeCount.linkedPlayerObject = global.playerFigure;
    
}
// intializeGame();
requestAnimationFrame(gameLoop);
document.addEventListener("keyup", clearVelocity);
document.addEventListener("keydown", setVelocity);
document.addEventListener("keydown", clickButtons);