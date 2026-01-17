import { global } from "../global.js";
class GameWon {
   
    draw = function () {

            // global.gameState = global.STATES.PLAYING
            global.ctx.fillStyle = "#f3a4a4";
            global.ctx.fillRect(0, 0,global.canvas.width, global.canvas.height);
            global.ctx.textAlign = 'center';
            global.ctx.fillStyle = "black";
            global.ctx.font = " bold 50px sans-serif";
            global.ctx.fillText(`You collected all the bones!Good job!`, global.canvas.width / 2, 200);
            global.ctx.font = " bold 50px sans-serif";
            global.ctx.fillText(`Press SPACE to restart!`, global.canvas.width / 2, 300 );
    }


}

export {GameWon};