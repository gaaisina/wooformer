import { global } from "../global.js"

class BaseGameObject {
      constructor (x, y, width, height) {
        this.x = x;
        this.y = y;
        this.previousX = this.x;
        this.previousY = this.y
        this.active = true;
        this.width = width;
        this.height = height;
        this.xVelocity = 0;
        this.yVelocity = 0;
        global.allGameObjects.push(this);
        this.index = global.allGameObjects.length - 1 ;
    }
    

    storePreviousPosition = function () {
        this.previousX = this.x;
        this.previousY = this.y;
    }

    getBoxBounds = function () {
        let bounds = {
            left: this.x,
            right: this.x + this.width,
            top: this.y,
            bottom: this.y + this.height
        };
        return bounds;
    }

    reactToCollision = function (collidingObject) {
    }
    // for safety, incase forget to override
    update = function () {
    }

    draw = function() {

    }


}

export {BaseGameObject}