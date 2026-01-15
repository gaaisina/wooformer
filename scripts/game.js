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
   
    
    
   
   
  


    for (let i = 0; i < global.allGameObjects.length; i++) {  
        let currentGameobject = global.allGameObjects[i];
            if (currentGameobject.name == "Bone") {
                global.allGameObjects[i].active = true;
            }
        }
        intializeGame();

    
         
}

function clickButtons(eventInformation) {
    const key = eventInformation.key;

    if(key === 'Enter') {
        if(global.gameState === global.STATES.MENU){
            resetGame();
           
        } 
    }
    if(key === ' ') {
        if(global.gameState === global.STATES.GAMEOVER 
        ){
            // global.gameState = global.STATES.MENU;
            resetGame();
    
        } if(global.gameState === global.STATES.GAMEWON){
            global.gameState = global.STATES.MENU;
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



 let imagePathDog = [];
    let imagePathBone = [];
    let imagePathPlatform = ["./images/platform.png"];
    let imagePathEnemy = [];
    let imagePathGameOver = [];
    let imagePathGameWon = [];
    let imagePathMenu = [];
    let imagePathScore = [];
    let imagePathLifeC = [];

function intializeGame() { 
   
    global.gameState = global.STATES.PLAYING;

    global.playerFigure = new Dog(30, 500, 30, 30, imagePathDog);
    global.playerFigure.startX = global.playerFigure.x;
    global.playerFigure.startY = global.playerFigure.y;
    console.log(global.playerFigure.startY)
    console.log(global.playerFigure.y)
    
    // global.playerFigure.useImagesAsSpritesheet(9, 4);
  
    let grassWidth = global.canvas.width;
    let grassY  = global.playerFigure.y + global.playerFigure.height;
    
    // want to make a row of images, better with css or js
    let grass = new Platform(0, global.canvas.height-50, grassWidth, 50, imagePathPlatform);
    let platform = new Platform(130, grassY - 50, 50, 50,imagePathPlatform);
    let platform12 = new Platform(80, grassY - 50, 50, 50, imagePathPlatform);
    let bone = new Bone(130, grassY - 250, Bone.width, Bone.height, imagePathBone);
    let bone1 = new Bone(210, grassY - 40, Bone.width, Bone.height, imagePathBone);
    
    let enemy = new Enemy(200, grassY - 50, 40, 40, imagePathEnemy);

    let platform1 = new Platform(250, grassY - 180, 50, 50, imagePathPlatform);
    let platform13 = new Platform(300, grassY - 180, 50, 50, imagePathPlatform);
    let platform2 = new Platform(425, grassY - 350, 50, 50, imagePathPlatform);
    
    let platform3 = new Platform(550, grassY - 325, 50, 50, imagePathPlatform);
    let bone2 = new Bone(280, grassY - 400, Bone.width, Bone.height, imagePathBone);
    let bone3 = new Bone(560, grassY - 370, Bone.width, Bone.height, imagePathBone);
    let bone4 = new Bone(425, grassY - 100, Bone.width, Bone.height, imagePathBone);
    let enemy1 = new Enemy(480, grassY - 140, 40, 40, imagePathEnemy);

    let platform4 = new Platform(400, grassY - 50, 50, 50,imagePathPlatform);
    let platform5 = new Platform(450, grassY - 50, 50, 50, imagePathPlatform);
    let platform6 = new Platform(700, grassY - 120, 50, 50, imagePathPlatform);
    let platform7 = new Platform(880, grassY - 220, 50, 50, imagePathPlatform);
    
    let bone5 = new Bone(850, grassY - 70, Bone.width, Bone.height, imagePathBone);
    let platform8 = new Platform(930, grassY - 220, 50, 50, imagePathPlatform);
    let platform9 = new Platform(1050, grassY - 360, 50, 50, imagePathPlatform);
    let bone6 = new Bone(980, grassY - 400, Bone.width, Bone.height, imagePathBone);
    let enemy2 = new Enemy(985, grassY - 40, 40, 40, imagePathEnemy);
    let platform10 = new Platform(1150, grassY - 440, 50, 50, imagePathBone);
    let bone7 = new Bone(1180, grassY - 470, Bone.width, Bone.height, imagePathBone);

    

    let scoreBoard = new ScoreCounter(10, 50, 300, 100, imagePathScore);
    scoreBoard.text = `Bones Collected:`
    scoreBoard.linkedPlayerObject = global.playerFigure;

    let lifeCount = new LifeCounter(10, 100, 300, 100, imagePathLifeC);
    lifeCount.text = `Lives left:`
    lifeCount.linkedPlayerObject = global.playerFigure;
    
}
// intializeGame();
requestAnimationFrame(gameLoop);
document.addEventListener("keyup", clearVelocity);
document.addEventListener("keydown", setVelocity);
document.addEventListener("keydown", clickButtons);