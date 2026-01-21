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
            this.runImg = new Image();
            this.runImg.src = '../images/runSpritesheet.png';
            this.walkRightImg = new Image();
            this.walkRightImg.src = '../images/walkRight.png';
            // animation
            this.currentAnimation = "walk";
            this.frameIndex  = 0;
            this.frameRate = 0;
            this.animations = {
                run: { image: this.runImg, frameCount: 8, frameWidth: 206, frameHeight: 206},
                walk: { image: this.walkRightImg, frameCount: 4, frameWidth: 200, frameHeight: 200}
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
        this.onGround = false;
        // assume dog is in the air;
        // apply gravity
        if (!this.onGround) {
            this.yVelocity += this.gravity * global.deltaTime
        }
        
        //move
        this.x += this.xVelocity * global.deltaTime;
        this.y += this.yVelocity * global.deltaTime;
        // this.yVelocity += this.gravity * global.deltaTime
        // }
        
        // //move
        // this.x += this.xVelocity * global.deltaTime;
        // this.y += this.yVelocity * global.deltaTime;

     

        // animation logic
        const currentAnim = this.animations[this.currentAnimation];
            
        this.animationTimer += global.deltaTime;
            if(this.animationTimer >= 1/this.frameRate) {
                this.frameIndex = (this.frameIndex + 1) % currentAnim.frameCount;
                this.animationTimer = 0; 
            }    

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