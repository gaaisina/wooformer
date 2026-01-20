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

let gameOverScreen = new GameOver;
let gameWonScreen = new GameWon;
let menuScreen = new Menu;

function gameLoop(totalTime) {
    global.deltaTime = totalTime - global.previousTotalTime;
    global.previousTotalTime = totalTime;
    global.deltaTime /= 1000;
   

    
    global.ctx.clearRect(0, 0, global.canvas.width, global.canvas.height);

    switch (global.gameState){
        case global.STATES.MENU:
            // menuScreen.update();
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
    global.deltaTime = 0;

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
            global.gameState = global.STATES.MENU;
            // resetGame();
    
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
            global.playerFigure.currentAnimation = "walk";
            global.facingLeft = false;
            global.playerFigure.xVelocity = 200;
            
            
            break;
        case "a":
            global.facingLeft = true;
            global.playerFigure.xVelocity = -200;
            global.playerFigure.currentAnimation = "walk";
            // console.log(global.playerFigure.currentAnimation)
            // console.log(global.playerFigure.x)
            break;
        case "w":
            global.playerFigure.yVelocity = -1300;
            global.playerFigure.currentAnimation = "jump";
            console.log(global.playerFigure.currentAnimation)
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
            global.playerFigure.frameIndex  = 0;


    }
}





function intializeGame() { 
   
    global.gameState = global.STATES.PLAYING;
    global.playerFigure = new Dog(2, 500, 60, 60);


    // global.playerFigure.startX = global.playerFigure.x;
    // global.playerFigure.startY = global.playerFigure.y;
    
    
    // global.playerFigure.useImagesAsSpritesheet(9, 4);
    // loop for creating grass
    for( let x = 0; x < 1200; x += 50){
        new Platform(x, global.canvas.height - 60, 60, 60 );
    }
    let grassY  = global.playerFigure.y + global.playerFigure.height;

    let platform = new Platform(70, grassY - 100, 60, 60,);
    let platform1 = new Platform(130, grassY - 100, 60, 60, );
    let bone = new Bone(120, grassY - 250, 25, 25);
    let bone1 = new Bone(200, grassY - 70, 25, 25 );
    let enemy = new Enemy(175, grassY-110, 90, 90);

    let platform2 = new Platform(270, grassY - 190, 60, 60 );
    let platform3 = new Platform(330, grassY - 190, 60, 60 );
    let bone2 = new Bone(280, grassY - 450, 25, 25 );

    let platform4 = new Platform(450, grassY - 90, 60, 60);
    let platform5 = new Platform(510, grassY - 90, 60, 60 );
    let bone3 = new Bone(445, grassY - 150, 25, 25 );
    let enemy1 = new Enemy(510, grassY - 175, 100, 100);

    let platform6 = new Platform(465, grassY - 420, 60, 60, );
    let platform7 = new Platform(610, grassY - 355, 60, 60 );
    let bone4 = new Bone(600, grassY - 420, 25, 25 );

    let platform8 = new Platform(700, grassY - 130, 60, 60 );
    let bone5 = new Bone(800, grassY - 140, 25, 25 );

    let platform9 = new Platform(850, grassY - 230, 60, 60 );
    let platform10 = new Platform(910, grassY - 230, 60, 60, );
    let enemy2 = new Enemy(960, grassY - 102, 100, 100 );

    let platform11 = new Platform(1050, grassY - 370, 60, 60, );
    let bone6 = new Bone(980, grassY - 400, 25, 25 );

    let platform12 = new Platform(1140, grassY - 450, 60, 60 );
    let bone7 = new Bone(1150, grassY - 520, 25, 25 );

    

    let scoreBoard = new ScoreCounter(10, 30, 300, 100 );
    scoreBoard.text = `Bones Collected:`
    scoreBoard.linkedPlayerObject = global.playerFigure;

    let lifeCount = new LifeCounter(10, 60, 300, 100 );
    lifeCount.text = `Lives left:`
    lifeCount.linkedPlayerObject = global.playerFigure;
}  


requestAnimationFrame(gameLoop);
document.addEventListener("keyup", clearVelocity);
document.addEventListener("keydown", setVelocity);
document.addEventListener("keydown", clickButtons);
