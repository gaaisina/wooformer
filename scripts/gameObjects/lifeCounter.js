import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class LifeCounter extends BaseGameObject {
    name = `LifeCounter`;
    text = '';
    linkedPlayerObject;
    

    draw = function () {

        global.ctx.fillStyle = "#358841";
        global.ctx.font = " bold 20px sans-serif";
        global.ctx.fillText(this.text + ' ' +`${this.linkedPlayerObject.lifeCounter}`+ `/3`, this.x, this.y); // we pass the updated score variable that is in the pacman ibject,  we also write global, because the oacmnis in the global scope now
        
       
        

    }
}

    
export {LifeCounter};