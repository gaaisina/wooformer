import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Bone extends BaseGameObject {
    name = `Bone`;
    width = 25;
    height = 25;
    draw = function () {
        global.ctx.fillStyle = "yellow";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);

    }
}

    
export {Bone};