import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Platform extends BaseGameObject {
    name = `Platform`;
    platformImg = new Image();
    constructor(x, y, width,  height){
        super(x, y, width, height);
        this.platformImg.src= "./images/platform.png";
    }
   
    draw = function () {
    
        // global.ctx.fillStyle = "#005500";
        // global.ctx.fillRect(this.x, this.y, this.width, this.height);
        global.ctx.drawImage(this.platformImg, this.x, this.y, this.width, this.height)
        

    }
    
}

    
export {Platform};