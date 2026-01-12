import { BaseGameObject } from "./baseGameObject.js";
import { global } from "../global.js";
class Dog extends BaseGameObject {
    
    gravity = 100;
    active = true;
    groundLevel = global.canvas.height - 4*this.height;
    y = this.groundLevel;
    onGround = false;
    
    update = function() {
   
        this.x += this.xVelocity * global.deltaTime;
        this.y += this.yVelocity * global.deltaTime;
        if(this.y <= this.groundLevel && this.onGround == false){
            this.yVelocity += this.gravity;
            
        } else {
            this.yVelocity = 0;
            this.onGround == true;
        }
        
        
    }

     draw = function() {
        global.ctx.fillStyle = "black";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    reactToCollision = function (collisionObject) {
            if (collisionObject.name == "Platform") {
            // this.xVelocity = 0;
            this.yVelocity = 0;
            this.y = collisionObject.y - this.height;
         }
        //   else if (collisionObject.name == "Candy") {
        //     this.score++;// increase the variable by one aftrer colliding with the object candy
        //     collisionObject.active = false;
        //     global.candiesCollected--;
            
            
        };
    



}

export {Dog} ;