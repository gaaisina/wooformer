import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Grass extends BaseGameObject {
    name = `grass`;
   
    draw = function () {
        global.ctx.fillStyle = "#359835";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);

    }
}

    
export {Grass};