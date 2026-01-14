import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Bone extends BaseGameObject {
    name = `Bone`;
    draw = function () {
        global.ctx.fillStyle = "yellow";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);

    }
}

    
export {Bone};