import { BaseGameObject } from "./baseGameObject.js";
import { global } from "../global.js";
import { Platform } from "./platform.js";
class Dog extends BaseGameObject {
    name = 'Dog';
    gravity = 3000; // added gravity
    onGround = false;
    score = 0;
    lifeCounter = 3;
    startX = this.x;
    startY = this.y

    update = function() {
        // assume dog is in the air;
        // apply gravity
        this.onGround = false;
        this.yVelocity += this.gravity * global.deltaTime
        
        //move
        this.x += this.xVelocity * global.deltaTime;
        this.y += this.yVelocity * global.deltaTime;
        // reset onGroound do the collision check canset it back to true if we are still touching floor
        

        const canvasBounds = global.getCanvasBounds();
        const playerBounds = this.getBoxBounds();
        // so the dog doesnt move out of frame
        if(playerBounds.top < canvasBounds.top){
            this.y = canvasBounds.top;
            this.yVelocity = 0; 
        } 

        if (playerBounds.left < canvasBounds.left) {
            this.x = canvasBounds.left;
            this.xVelocity = 0;
        }

        if (playerBounds.right > canvasBounds.right) {
            this.x = canvasBounds.right - this.width;
            this.xVelocity = 0;   
        }
  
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
                    if (overlapTop < overlapBottom ) {
                        // Collision from top (player landing on platform)
                        this.y = platformBounds.top - this.height;
                        this.yVelocity = 0;
                        this.onGround = true;
                    } else if(overlapBottom < overlapTop){
                        // Collision from bottom (player hitting platform from below)
                        // this.y = platformBounds.bottom;
                        this.y = platformBounds.bottom += .1;
                        this.yVelocity = 0;
                        
                    }  
                } 
            } 

            else if (collisionObject.name == "Bone") {
                    this.score++;
                    collisionObject.active = false;
                    global.bonesCollected--;
                    if(global.bonesCollected === 0){
                        global.gameState = global.STATES.GAMEWON
                    }
            }
        }
        
    }

export {Dog} ;