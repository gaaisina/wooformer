import { global } from "../global.js";
class GameWon {
    constructor() {
        this.gameWonImg = new Image();
        this.gameWonImg.src = './images/gameWon.jpg'; 
    }
    draw = function () {
            global.ctx.drawImage(this.gameWonImg, 0, 0, global.canvas.width, global.canvas.height)
    }


}

export {GameWon};