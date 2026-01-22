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
import { LifeLost } from "./gameObjects/lifeLostMessage.js";

let gameOverScreen = new GameOver;
let gameWonScreen = new GameWon;
let menuScreen = new Menu;
global.lifeLostMessage = new LifeLost;
const bakground = document.querySelector('#background')

function gameLoop(totalTime) {
    global.deltaTime = totalTime - global.previousTotalTime;
    global.previousTotalTime = totalTime;
    global.deltaTime /= 1000;



    global.ctx.clearRect(0, 0, global.canvas.width, global.canvas.height);

    switch (global.gameState) {
        case global.STATES.MENU:
            menuScreen.update();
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

            // call the lifeLostMessage after the loop that goes through the object array, so it's drawn on top of other objects
            global.lifeLostMessage.update();
            global.lifeLostMessage.draw();
            // global.lifeLostMessage.reset();
            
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
    global.facingLeft = false;
    global.lifeLostMessage.timer = 0;
    intializeGame();


}

function clickButtons(eventInformation) {
    const key = eventInformation.key;

    if (key === 'Enter') {
        if (global.gameState === global.STATES.MENU) {
            resetGame();

        }
    }
    if (key === ' ') {
        if (global.gameState === global.STATES.GAMEOVER
        ) {
            global.gameState = global.STATES.MENU;
            menuScreen.skipToEnd();


        } if (global.gameState === global.STATES.GAMEWON) {
            global.gameState = global.STATES.MENU;
            menuScreen.skipToEnd();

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
            global.facingLeft = false;
            global.playerFigure.xVelocity = 300;
            global.playerFigure.frameRate = 16;
            global.playerFigure.currentAnimation = "run";


            break;
        case "a":
            global.facingLeft = true;
            global.playerFigure.xVelocity = -300;
            global.playerFigure.frameRate = 16;
            global.playerFigure.currentAnimation = "run";
            break;
        case "w":
            if (global.playerFigure.onGround) {
                global.playerFigure.yVelocity = -1400;
                global.playerFigure.currentAnimation = "run";
                global.playerFigure.frameRate = 16;
            }
            break;
    }

}

function clearVelocity(eventInformation) {
    switch (eventInformation.key) {
        case "d":
            global.playerFigure.xVelocity = 0;
            global.playerFigure.frameRate = 6;
            global.playerFigure.currentAnimation = "idle";
            global.playerFigure.frameIndex = 0;
            global.playerFigure.animationTimer = 0
            break;
        case "a":
            global.playerFigure.xVelocity = 0;
            global.playerFigure.frameRate = 6;
            global.playerFigure.currentAnimation = "idle";
            global.playerFigure.frameIndex = 0;
            global.playerFigure.animationTimer = 0
            break;

        case "w":
            global.playerFigure.frameIndex = 0;
            global.playerFigure.frameRate = 6;
            global.playerFigure.currentAnimation = "idle";
            global.playerFigure.animationTimer = 0
            break;


    }
}


function intializeGame() {
    // Set the background image after game is initialized
    bakground.style.backgroundImage = "url('./images/background.jpg')"

    global.gameState = global.STATES.PLAYING;
    global.playerFigure = new Dog(2, 500, 70, 70);
    // loop for creating grass
    for (let x = 0; x < 1200; x += 50) {
        new Platform(x, global.canvas.height - 60, 55, 55);
    }
    let grassY = global.playerFigure.y + global.playerFigure.height;
    // creating the platforms, bones and enemies
    let platform = new Platform(80, grassY - 110, 55, 55);
    let platform1 = new Platform(130, grassY - 110, 55, 55,);
    let bone = new Bone(120, grassY - 280, 50, 50);
    let bone1 = new Bone(210, grassY - 90, 50, 50);
    let enemy = new Enemy(190, grassY - 110, 90, 90);

    let platform2 = new Platform(280, grassY - 210, 60, 60);
    let platform3 = new Platform(335, grassY - 210, 60, 60);
    let bone2 = new Bone(280, grassY - 450, 50, 50);

    let platform4 = new Platform(470, grassY - 100, 60, 60);
    let platform5 = new Platform(525, grassY - 100, 60, 60);
    let bone3 = new Bone(460, grassY - 155, 50, 50);
    let enemy1 = new Enemy(525, grassY - 190, 100, 100);

    let platform6 = new Platform(475, grassY - 420, 55, 55,);
    let platform7 = new Platform(625, grassY - 355, 55, 55);
    let bone4 = new Bone(630, grassY - 500, 50, 50);

    let platform8 = new Platform(700, grassY - 130, 55, 55);
    let bone5 = new Bone(830, grassY - 130, 50, 50);

    let platform9 = new Platform(840, grassY - 230, 60, 60);
    let platform10 = new Platform(895, grassY - 230, 60, 60);


    let platform11 = new Platform(1050, grassY - 370, 55, 55,);
    let bone6 = new Bone(980, grassY - 400, 50, 50);
    let enemy2 = new Enemy(955, grassY - 130, 100, 100);

    let platform12 = new Platform(1140, grassY - 450, 55, 55);
    let bone7 = new Bone(1145, grassY - 540, 50, 50);


    // creating the score and life boards
    let scoreBoard = new ScoreCounter(10, 30, 300, 100);
    scoreBoard.text = `Bones Collected:`
    scoreBoard.linkedPlayerObject = global.playerFigure;

    let lifeCount = new LifeCounter(10, 70, 300, 100);
    lifeCount.text = `Lives left:`
    lifeCount.linkedPlayerObject = global.playerFigure;
}

// function, that makes sure tha game updates the timer and state(player position)  when user leaves the browser
let browserLeftTime;
function visibilityChanged() {

    if (document.visibilityState === "hidden") {
        browserLeftTime = performance.now();

    } else if (document.visibilityState === "visible") {
        let timeDifference = performance.now() - browserLeftTime;
        global.previousTotalTime += timeDifference;
        console.log('time')
    }
}

// function that waits for the images to load 
let loadedImages = 0;
function checkImagesLoaded() {
    loadedImages++;
    if (loadedImages == 1) {

        requestAnimationFrame(gameLoop);

        document.addEventListener("keyup", clearVelocity);
        document.addEventListener("keydown", setVelocity);
        document.addEventListener("keydown", clickButtons);
        document.addEventListener("visibilitychange", visibilityChanged)
    }
}

menuScreen.menuImg.onload = checkImagesLoaded;

// requestAnimationFrame(gameLoop);

// document.addEventListener("keyup", clearVelocity);
// document.addEventListener("keydown", setVelocity);
// document.addEventListener("keydown", clickButtons);
// document.addEventListener("visibilitychange", visibilityChanged)