import { global } from "../global.js";

class LifeLost {
    constructor() {
        this.active =  false;
        this.timer = 0;
        this.duration = 1;
        this.lifeLostImg = new Image();
        this.lifeLostImg.src = './images/lifeLost.jpg'; 
    }

    show = function() {
        this.active = true;
        this.timer = this.duration;
    }

    // reset = function() {
    //     this.active = false;
    //     this.timer = 0;
    // }
    update = function() {
        if(this.active) {
            this.timer -= global.deltaTime;
            if (this.timer <=0) {
                this.active = false;
            }
        }
    }

    draw = function() {
        if (this.active){
        // global.ctx.fillStyle = "#358841";
        // global.ctx.font = " bold 25px sans-serif";
        // global.ctx.textAlign  = 'center';       
        // global.ctx.fillText(`Oops you lost a life`, 800, 300);
        global.ctx.drawImage(this.lifeLostImg, 0, 0, 1200, 600);
        } 
    }


}

export {LifeLost};