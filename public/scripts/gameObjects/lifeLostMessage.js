import { global } from "../global.js";

class LifeLost {
    constructor() {
        this.active =  false;
        this.timer = 0;
        this.duration = 1;
        this.lifeLostImg = new Image();
        this.lifeLostImg.src = './images/lifeLost.png'; 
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
        global.ctx.shadowColor = "rgba(0, 0, 0, 0.3)";

        global.ctx.drawImage(this.lifeLostImg, 200, 100, 800, 400);
        } 
    }


}

export {LifeLost};