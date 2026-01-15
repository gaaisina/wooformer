import {global} from "../global.js";
import { BaseGameObject } from "./baseGameObject.js";

class Platform extends BaseGameObject {
    name = `Platform`;
    
    draw = function () {
        global.ctx.fillStyle = "#005500";
        global.ctx.fillRect(this.x, this.y, this.width, this.height);

    }
}

    
export {Platform};