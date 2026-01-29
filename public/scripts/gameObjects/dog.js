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
        this.startY = this.y;
            // image
            this.runImg = new Image();
            this.runImg.src = './images/runSpritesheet.png';
            this.idleImg = new Image();
            this.idleImg.src = './images/idleSpritesheet.png';
            // animation
            this.currentAnimation = "idle";
            this.frameIndex  = 0;
            this.frameRate = 6;
            this.animations = {
                run: { image: this.runImg, frameCount: 8, frameWidth: 206, frameHeight: 206},
                idle: { image: this.idleImg, frameCount: 7, frameWidth: 206, frameHeight: 206}
                };


            this.animationTimer = 0;

    }

        getBoxBounds = function() {
            let bounds = {
                left: this.x + 5,
                right: this.x + this.width - 5,
                top: this.y,
                bottom: this.y + this.height,
            };
            return bounds
        }

    update = function() {
        const currentAnim = this.animations[this.currentAnimation];
        const canvasBounds = global.getCanvasBounds();
        const playerBounds = this.getBoxBounds();


        this.onGround = false;
        // assume dog is in the air;
        // apply gravity
        if (!this.onGround) {
            this.yVelocity += this.gravity * global.deltaTime;
        }
        
        //movement
        this.x += this.xVelocity * global.deltaTime;
        this.y += this.yVelocity * global.deltaTime;

        // animation logic
        //create a timer
        this.animationTimer += global.deltaTime;
        // when the timer is bigger than the time per frame, we trigger the change
            if(this.animationTimer >= 1/this.frameRate) {
                this.frameIndex = (this.frameIndex + 1) % currentAnim.frameCount;
                this.animationTimer = 0; 
            }    


        // Bounds check so the dog doesnt mmove oout of the canvas
        if(playerBounds.top < canvasBounds.top - 70){
            this.y = canvasBounds.top - 70;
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
        const currentAnim = this.animations[this.currentAnimation];
        const sourceX = this.frameIndex * currentAnim.frameWidth;
        

        if(global.facingLeft) {
            global.ctx.save();
            global.ctx.translate(this.x + this.width, this.y)
            global.ctx.scale(-1, 1)
            global.ctx.drawImage(currentAnim.image, sourceX, 0, currentAnim.frameWidth, currentAnim.frameHeight, 0, 0, this.width, this.height);
            global.ctx.restore();
        } else {
            global.ctx.drawImage(currentAnim.image, sourceX, 0, currentAnim.frameWidth, currentAnim.frameHeight, this.x, this.y, this.width, this.height);
        }
        


    }

    reactToCollision = function (collisionObject) {
            this.onGround =false;
            // collison check with the platforms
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
                        // this.onGround = true;
                    } else {
                        this.x = platformBounds.right;
                        // this.onGround = true;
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
                        this.y = platformBounds.bottom + .1;
                        this.yVelocity = 0;
                        
                    }  
                } 
            } 
            // collecting the bones
            else if (collisionObject.name === "Bone") {
                    this.score++;
                    collisionObject.active = false;
                    global.bonesCollected--;
                    if(global.bonesCollected === 0){
                        // when all bones are collected, show the gameWOn screen
                        global.gameState = global.STATES.GAMEWON
                    }
            }
        }


    }
        


export {Dog} ;