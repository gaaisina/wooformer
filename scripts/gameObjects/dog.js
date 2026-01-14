import { BaseGameObject } from "./baseGameObject.js";
import { global } from "../global.js";
class Dog extends BaseGameObject {
    name = 'Dog';
    
    gravity = 8000; // added gravity
    active = true;
    groundLevel = global.canvas.height-100;
    y = this.groundLevel; // delete later
    onGround = false;
    score = 0;
    lifeCounter = 3;
    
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
        const playerBounds   = this.getBoxBounds();
        const platformBounds = collisionObject.getBoxBounds();
                // Calculate overlaps
        const overlapLeft = playerBounds.right - platformBounds.left;
        const overlapRight = platformBounds.right - playerBounds.left;
        const overlapTop = playerBounds.bottom - platformBounds.top;
        const overlapBottom = platformBounds.bottom - playerBounds.top;
              // Find the smallest overlap
        const minOverlapX = Math.min(overlapLeft, overlapRight);
        const minOverlapY = Math.min(overlapTop, overlapBottom);

        // Resolve collision on the axis with smallest overlap
        if (minOverlapX < minOverlapY) {
            // Horizontal collision
            if (overlapLeft < overlapRight) {
            this.x = platformBounds.left - this.width;
            } else {
            this.x = platformBounds.right;
            }
            this.xVelocity = 0;
        } else {
            // Vertical collision
            if (overlapTop < overlapBottom) {
            // Collision from top (player landing on platform)
            this.y = platformBounds.top - this.height;
            this.yVelocity = 0;
            this.onGround = true;
            } else if(this.y = platformBounds.bottom){
            // Collision from bottom (player hitting platform from below)
            // this.y = platformBounds.bottom;
             this.yVelocity += this.gravity * global.deltaTime;
            
            }   
        }
        } else if (collisionObject.name == "Bone") {
    
            this.score++;
            collisionObject.active = false;
            global.bonesCollected--;
            if(global.bonesCollected = 5){
                console.log(`Great! You collected all the bones`)
            }
        }
    }

        // // Find the smallest overlap
        // const minOverlap = Math.min(overlapTop, overlapBottom, overlapRight, overlapLeft);

        // // Resolve collision based on smallest overlap
        // if (minOverlap === overlapTop && this.yVelocity > 0) {
        //     // Dog landed on top of platform
        //     this.y = platformBounds.top - this.height;
        //     this.yVelocity = 0;
        //     this.onGround = true;
        // } else if (minOverlap === overlapBottom && this.yVelocity < 0) {
        //     // Dog hit bottom of platform (hit head)
        //     this.y = platformBounds.bottom;
        //     this.yVelocity = 0;
        // } else if (minOverlap === overlapRight && this.xVelocity > 0) {
        //     // Dog hit left side of platform (moving right)
        //     this.x = platformBounds.left - this.width;
        //     this.xVelocity = 0;
        // } else if (minOverlap === overlapLeft && this.xVelocity < 0) {
        //     // Dog hit right side of platform (moving left)
        //     this.x = platformBounds.right;
        //     this.xVelocity = 0;
        // } 
        

      
      
      
    //     }

    // }


 

  


                      // Find the smallest overlap
                // const minOverlapX = Math.min(overlapLeft, overlapRight);
                // const minOverlapY = Math.min(overlapTop, overlapBottom);

                // Resolve collision on the axis with smallest overlap
        //         if (minOverlapX < minOverlapY) {
        //             // Horizontal collision
        //             if (overlapLeft < overlapRight) {
        //             this.x = collisionObject.x - this.width;
        //             } else {
        //             this.x = collisionObject.x + collisionObject.width;
        //             }
        //             this.xVelocity = 0;
        //         } else {
        //             // Vertical collision
        //             if (overlapTop < overlapBottom) {
        //             // Collision from top (player landing on platform)
        //             this.y = collisionObject.y - this.height;
        //             this.yVelocity = 0;
        //             this.onGround = true;
        //             } else {
        //             // Collision from bottom (player hitting platform from below)
        //             this.y = collisionObject.y + collisionObject.height;
        //             this.yVelocity = 0;
        //             }
        //         }  
        //     }
        //          else if (collisionObject.name == "Bone") {
        //         this.score++;// increase the variable by one aftrer colliding with the object candy
        //         collisionObject.active = false;
        //         global.bonesCollected--;
        //          }
        //     }
        // }

            



            // if(this.yVelocity > 0 && playerBounds.bottom >= platformBounds.top){
            //     this.yVelocity = 0;
            //     this.y = collisionObject.y - this.height;
            // } 
            // else if(this.yVelocity < 0 && playerBounds.top <= platformBounds.bottom) {
            //     this.yVelocity = 0;
            //     this.y = collisionObject.y + this.height;
                
                
            // }


}
export {Dog} ;