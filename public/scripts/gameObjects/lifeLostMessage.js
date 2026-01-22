import { global } from "../global.js";

class LifeLost {
    constructor() {
        this.active =  false;
        this.timer = 0;
        this.duartion = 2;
    }

    update = function() {
        if(this.active) {
            this.timer = this.duration
            this.timer -= global.deltaTime;
            if (this.timer <=0) {
                this.active = false;
            }
        }
    }

    draw = function() {
        global.ctx.fillStyle = "#358841";
        global.ctx.font = " bold 25px sans-serif";
        global.ctx.textAlign  = 'center';       
        global.ctx.fillText(`Oops you lost a life`, 500, 300);
    }


}

export {LifeLost};