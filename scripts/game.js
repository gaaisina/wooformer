import { global } from "./global.js";
import { Dog } from "./gameObjects/dog.js";
import { BaseGameObject } from "./gameObjects/baseGameObject.js";
import { Platform } from "./gameObjects/platform.js";
import { Grass } from "./gameObjects/grass.js";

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

        currentGameobject.update();
        global.checkCollisionWithAnyObject(currentGameobject);
        currentGameobject.draw();
    }

    requestAnimationFrame(gameLoop);
}

function setVelocity(eventInformation) {
    switch (eventInformation.key) {
        case "d":
            
            global.playerFigure.xVelocity = 200;
            
            break;
        case "a":
             global.playerFigure.xVelocity = -200;
            break;
        case "w":
            global.playerFigure.yVelocity = -3000;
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
           global.playerFigure.yVelocity = 100 ;
           
            break;
    }
}


function intializeGame() { 
    
    global.playerFigure = new Dog(100, 744, 64, 64);
    // global.playerFigure.useImagesAsSpritesheet(9, 4);
  
    let grassWidth = global.canvas.width;
    let grassHeight = global.canvas.height;
    let grassY  = global.playerFigure.y + global.playerFigure.height;
    let grass = new Grass(0, grassY, grassWidth, grassHeight);
      let platform = new Platform(300, 844, 200, 100);
    // let platform1 = new Platform(800, grassY - 100, 200, 100);
    let platform2 = new Platform(1200, grassY - 250, 90, 70);
    let platform3 = new Platform(1400, grassY - 300, 90, 70);
    
}

intializeGame();
requestAnimationFrame(gameLoop);
document.addEventListener("keyup", clearVelocity);
document.addEventListener("keydown", setVelocity);