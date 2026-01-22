import { global } from "../global.js";


class Menu {
    constructor() {
        this.menuImg = new Image();
        this.menuImg.src = './images/menuSpritesheet.png'; // Use the correct path and extension

        this.frameIndex  = 0;
        this.frameRate = 3;
        this.animations = {
            menu: { image: this.menuImg, 
                    frameCount: 9, 
                    frameWidth: 1200, 
                    frameHeight: 600}
            };
        this.animationTimer = 0;
        this.animationComplete = false;
    }

    update= function(){
        if(!this.animationComplete){
            //create a timer
            this.animationTimer += global.deltaTime;
            // when the timer is bigger than the time per frame, we trigger the change
            if(this.animationTimer >= 1/this.frameRate) {
                this.frameIndex++;
                this.animationTimer = 0;
            } 
            if(this.frameIndex >= this.animations.menu.frameCount - 1) {
                this.frameIndex = this.animations.menu.frameCount - 1;
                this.animationComplete = true;
            }
        }
    }

    // reset = function() {
    //     this.frameIndex = 0;
    //     this.animationTimer = 0;
    //     this.animationComplete = false;
    // }

    skipToEnd = function() {
        this.frameIndex = 8;
        this.animationTimer = 0;
        this.animationComplete = true;
    }
       
    draw = function () {


        const sourceX = this.frameIndex * this.animations.menu.frameWidth;

        global.ctx.drawImage(this.animations.menu.image, sourceX, 0, this.animations.menu.frameWidth, this.animations.menu.frameHeight, 0, 0, global.canvas.width, global.canvas.height);


    }


}

export {Menu};