import { global } from "../global.js";


class Menu {
    constructor() {
        this.menuImg = new Image();
        this.menuImg.src = 'images/menu.jpg'; // Use the correct path and extension!
        this.frameIndex  = 0;
        this.frameRate = 6;
        this.animations = {
            menu: { image: this.menuImg, 
                    frameCount: 8, 
                    frameWidth: 1200, 
                    frameHeight: 600}
            };
        this.animationTimer = 0;
    }

    // update= function(){
    //     //create a timer
    //     this.animationTimer += global.deltaTime;
    //     // when the timer is bigger than the time per frame, we trigger the change
    //     if(this.animationTimer >= 1/this.frameRate) {
    //         if(this.frameIndex < this.animations.menu.frameCount - 1) {}
    //         this.frameIndex++;
    //         this.animationTimer = 0;
    //     } else {
    //         this.frameIndex = this.frameCount - 1;
    //     }
    // }
       
    draw = function () {


        // const sourceX = this.frameIndex * this.animations.menu.frameWidth;
        
        // global.ctx.drawImage(this.animations.menu.image, sourceX, 0, this.animations.menu.frameWidth, this.animations.menu.frameHeight, this.x, this.y, this.width, this.height);
            global.ctx.drawImage(this.menuImg, 0, 0, global.canvas.width, 600)

    }


}

export {Menu};