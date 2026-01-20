import { BaseGameObject } from "./baseGameObject.js";
import { global } from "../global.js";
import { Platform } from "./platform.js";
class Dog extends BaseGameObject {
    name = 'Dog';

    constructor(x, y, width, height){
        super(x, y, width, height);
        this.gravity = 3000; // added gravity
        this.onGround = false;
        this.score = 0;
        this.lifeCounter = 3;
        this.startX = this.x;
        this.startY = this.y
        // image
            this.jumpImg = new Image();
            this.jumpImg.src = '../images/jumpSpritesheet.png';
            this.walkRightImg = new Image();
            this.walkRightImg.src = '../images/walkRight.png';
            // animation
            this.currentAnimation = "walkRight";
            this.frameIndex  = 0;
            this.frameRate = 14;
            this.animations = {
                jump: { image: this.jumpImg, frameCount: 8, frameWidth: 200, frameHeight: 200},
                walkRight: { image: this.walkRightImg, frameCount: 8, frameWidth: 200, frameHeight: 200}
                };
            this.animationTimer = 0;

    }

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

        //animation
        this.animationTimer += global.deltaTime;
        if(this.yVelocity > 0){
            this.frameIndex = 0;
        } else{
            if(this.animationTimer >= 1/this.frameRate) {
                if(this.frameIndex< 1 || this.frameIndex >=4){
                    this.frameIndex = 1;
                } else {
                    this.frameIndex = (this.frameIndex + 1) % this.animations.frameCount;
                } this.animationTimer = 0;
            }
        } 
  
    }

    draw = function() {
        const sourceX = this.frameIndex * this.animations.frameWidth;
        
        global.ctx.drawImage(this.animations.image, sourceX, 0, this.animations.frameWidth, this.animations.frameHeight, this.x, this.y, this.width, this.height);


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
                        this.y = platformBounds.bottom + .1;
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