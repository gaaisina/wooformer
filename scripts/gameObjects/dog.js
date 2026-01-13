import { BaseGameObject } from "./baseGameObject.js";
import { global } from "../global.js";
class Dog extends BaseGameObject {
    
    gravity = 8000; // added gravity
    active = true;
    groundLevel = global.canvas.height-100;
    y = this.groundLevel; // delete later
    onGround = false;
    score = 0;
    lives = 3;
    
    update = function() {
        let canvasBounds = global.getCanvasBounds();
        let playerBounds = this.getBoxBounds();
        this.x += this.xVelocity * global.deltaTime;
        this.y += this.yVelocity * global.deltaTime;
    
        if(!this.onGround){
            this.yVelocity += this.gravity * global.deltaTime;
        }
        if(this.y >= this.groundLevel){
            this.y = this.groundLevel;
            this.yVelocity = 0;
            this.onGround = true;
        } else {
            this.onGround = false
        }
    
        // if(this.y <= this.groundLevel && !this.onGround){
        //     this.yVelocity += this.gravity * global.deltaTime;
            
        //     // if the dog's y coordinate is smaller than ground level and onGroun
        // } else if(this.y >= this.groundLevel){
        //     this.y = this.groundLevel
            
        // }  else {
        //     this.yVelocity = 0;
        //     this.onGround === true;
        // }

       
    

        if (playerBounds.left < canvasBounds.left) {
            this.x = canvasBounds.left;
            this.xVelocity = 0;
            
        }

        // else if (playerBounds.right >= 400) {
        //     // this.x = canvasBounds.right;
        //     this.xVelocity = 0;
        // }
        
        
    }

    draw = function() {
        global.ctx.fillStyle = "black";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    reactToCollision = function (collisionObject) {
            if (collisionObject.name == "Platform") {
                let playerBounds = this.getBoxBounds();
                let platformBounds = collisionObject.getBoxBounds();
                const overlapRight = playerBounds.right - platformBounds.left;
                const overlapLeft = platformBounds.left - playerBounds.right;
                const overlapTop = playerBounds.bottom - platformBounds.top;
                const overlapBottom = platformBounds.bottom - playerBounds.top;





            if(this.yVelocity > 0 && playerBounds.bottom >= platformBounds.top){
                this.yVelocity = 0;
                this.y = collisionObject.y - this.height;
            } 
            else if(this.yVelocity < 0 && playerBounds.top <= platformBounds.bottom) {
                this.yVelocity = 0;
                this.y = collisionObject.y + this.height;
                
                
            }
        
            } 
            else if (collisionObject.name == "Bone") {
                this.score++;// increase the variable by one aftrer colliding with the object candy
                collisionObject.active = false;
                global.bonesCollected--;
                
                
            };
        
    }
}




export {Dog} ;