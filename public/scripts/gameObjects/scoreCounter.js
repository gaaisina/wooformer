import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class ScoreCounter extends BaseGameObject {
    name = `ScoreCounter`;
    text = '';
    linkedPlayerObject;
    

    draw = function () {
        
        global.ctx.fillStyle = "#358841";
        global.ctx.font = " bold 30px sans-serif";
        global.ctx.fillText(this.text + ' ' +`${this.linkedPlayerObject.score}`+`/8`, this.x, this.y); // we pass the updated score variable that is in the pacman ibject,  we also write global, because the oacmnis in the global scope now
        
       
        

    }
}

    
export {ScoreCounter};