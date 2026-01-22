import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Bone extends BaseGameObject {
    
    
    constructor(x, y, width, height) {
        super(x, y, width, height);
        this.name = `Bone`;
        // this.width = 50;
        // this.height = 50;
        // image
        this.boneImg = new Image();
        this.boneImg.src = './images/BoneSpritesheet.png';
        // animation
       
        this.frameIndex  = 0;
        this.frameRate = 6;
        this.animations = {
            bone: { image: this.boneImg, 
                    frameCount: 6, 
                    frameWidth: 200, 
                    frameHeight: 200}
            };
        this.animationTimer = 0;
        
        }

        getBoxBounds = function() {
            let bounds = {
                left: this.x + 15,
                right: this.x + this.width - 15,
                top: this.y + 15,
                bottom: this.y + this.height - 15,
            };
            return bounds
        }
    
    update = function () {
        //create a timer
        this.animationTimer += global.deltaTime;
        // when the timer is bigger than the time per frame, we trigger the change
        if(this.animationTimer >= 1/this.frameRate) {
            this.frameIndex = (this.frameIndex + 1) % this.animations.bone.frameCount;
            this.animationTimer = 0;
            
        }

    }
    draw = function () {
        const sourceX = this.frameIndex * this.animations.bone.frameWidth;
        
        global.ctx.drawImage(this.animations.bone.image, sourceX, 0, this.animations.bone.frameWidth, this.animations.bone.frameHeight, this.x, this.y, this.width, this.height);
        

    }
}

    
export {Bone};