import { global } from "../global.js";


class GameOver {
    constructor() {
        this.gameOverImg = new Image();
        this.gameOverImg.src = './images/gameOver.jpg'; 
    }
    draw = function () {

    
         
            global.ctx.drawImage(this.gameOverImg, 0, 0, global.canvas.width, global.canvas.height)
            global.ctx.fillStyle = "#98cc87";
            global.ctx.font = " bold 120px sans-serif";
            global.ctx.fillText(`${global.playerFigure.score}`, 1055, 360 );
           
    }


}

export {GameOver};