import { global } from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";



class Enemy extends BaseGameObject {
    name = "Enemy";

    constructor(x, y, width, height){
        super(x, y, width, height);
        this.yMin = this.y;
        this.previousY = this.y;
        this.yMax = this.y - 200;
        this.yVelocity =-200;
    }


    update = function () {
        this.storePreviousPosition();
        this.y += this.yVelocity * global.deltaTime;
       
        
        if( this.y <= this.yMax){
            this.y = this.yMax;
            this.yVelocity = 200;
        } else if(this.y >= this.yMin) {
            this.y = this.yMin
            this.yVelocity = -200;
        }

    }

    reactToCollision = function (collidingObject) {
        if (collidingObject.name ===  "Dog" && collidingObject.active)
        {
            collidingObject.lifeCounter--;
            collidingObject.x = collidingObject.startX;
            collidingObject.y = collidingObject.startY;
            collidingObject.xVelocity = 0;
            collidingObject.yVelocity = 0;

            if(collidingObject.lifeCounter <= 0) {
                // here the player loses allthree lives, so has to restart the level
                global.gameState = global.STATES.GAMEOVER;

            }
        } 
    };
    
    draw = function(){
        global.ctx.fillStyle = "#fa0101";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);
    }

}
export { Enemy };
