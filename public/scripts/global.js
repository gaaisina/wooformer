
let global = {};

global.canvas = document.querySelector("#canvas");
global.ctx = canvas.getContext("2d");

global.ctx.imageSmoothingEnabled = false;
global.ctx.webkitImageSmoothingEnabled = false; 
global.ctx.mozImageSmoothingEnabled = false;
global.previousTotalTime = 0;
global.deltaTime = 0;
global.allGameObjects = [];
global.playerFigure;
global.bonesCollected = 8;
global.facingLeft = false;
global.lifeLostMessage;
global.STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
  GAMEOVER: 'gameover',
  GAMEWON: `gamewon`
};
global.gameState = global.STATES.MENU;


global.getCanvasBounds = function () {
    let bounds = {
        left: 0,
        right: this.canvas.width,
        top: 0, 
        bottom: this.canvas.height,
            };
    return bounds;
};

global.checkCollisionWithAnyObject = function (givenObject) {
    for (let i = 0; i < this.allGameObjects.length; i++) {
        let currentOtherObject = this.allGameObjects[i];
        if (currentOtherObject == givenObject || currentOtherObject.active == false) {
            continue;
        }
        
        let isColliding = this.detectBoxCollision(givenObject, currentOtherObject);
        if (isColliding) {
            givenObject.reactToCollision(currentOtherObject);
            currentOtherObject.reactToCollision(givenObject);
        }
    }
}

global.detectBoxCollision = function (gameObject1, gameObject2) {
    let box1 = gameObject1.getBoxBounds();
    let box2 = gameObject2.getBoxBounds(); 

    if (box1.right >= box2.left &&
        box1.left <= box2.right &&
        box1.bottom >= box2.top &&
        box1.top <= box2.bottom) {
            return true;
        }
    else {
        return false;
    }
    
}

export {global}