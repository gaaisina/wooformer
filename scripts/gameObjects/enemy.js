import { global } from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";



class Enemy extends BaseGameObject {
    name = "Enemy";

    constructor(x, y, width, height){
        super(x, y, width, height);
        // this.y = Math.random()*(540-150) + 150 ;
        this.yMin = this.y;
        this.yMax = this.y - 280;
        // this.yVelocity = 200 + Math.random()*200;
        // image
        this.enemyImg = new Image();
        this.enemyImg.src = '../images/enemy.png';
        // animation
        this.currentAnimation = "enemy";
        this.frameIndex  = 0;
        this.frameRate = 6;
        this.animations = {
            enemy: { image: this.enemyImg, 
                    frameCount: 5, 
                    frameWidth: 202, 
                    frameHeight: 202}
            };
        this.animationTimer = 0;
    }


        getBoxBounds = function() {
        let bounds = {
            left: this.x + 10,
            right: this.x + this.width - 10,
            top: this.y + 10,
            bottom: this.y + this.height - 10,
        };
        return bounds
    }

    update = function () {
        this.storePreviousPosition();
        this.y += this.yVelocity * global.deltaTime;
       
        // if( this.y <= this.yMax){
        //     this.y = this.yMax;
        //     this.yVelocity = 200; 
        // } else if(this.y >= this.yMin) {
        //     this.y = this.yMin
        //     this.yVelocity = -200
        // }
          if( this.y <= this.yMax){
            this.y = this.yMax;
            this.yVelocity = 100 + Math.random()*100;
            // this.frameRate = 6;
        } else if(this.y >= this.yMin) {
            this.y = this.yMin
            this.yVelocity = -200 - Math.random()*100;
            this.frameRate =  10;
        }
 
         //create a timer
        this.animationTimer += global.deltaTime;
        if(this.yVelocity > 0){
            this.frameIndex = 0;
        } else{
            if(this.animationTimer >= 1/this.frameRate) {
                if(this.frameIndex< 1 || this.frameIndex >=4){
                    this.frameIndex = 1;
                } else {
                    this.frameIndex = (this.frameIndex + 1) % this.animations.enemy.frameCount;
                } this.animationTimer = 0;
            }
        } 
        // when the timer is bigger than the time per frame, we trigger the change
        //  this.frameIndex = (this.frameIndex + 1) % this.animations.enemy.frameCount;
            // this.animationTimer = 0;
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
        const sourceX = this.frameIndex * this.animations.enemy.frameWidth;
        
        global.ctx.drawImage(this.animations.enemy.image, sourceX, 0, this.animations.enemy.frameWidth, this.animations.enemy.frameHeight, this.x, this.y, this.width, this.height);
        
    }

}
export { Enemy };
