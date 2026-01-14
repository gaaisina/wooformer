import { global } from "../global.js";
class GameWon {
   
    draw = function () {

    
            global.ctx.fillStyle = "white";
            global.ctx.fillRect(0, 0,global.canvas.width, global.canvas.height);
            global.ctx.fillStyle = "black";
            global.ctx.font = " bold 10px sans-serif";
            global.ctx.fillText(`Yaaay, you collected all the bones! Let's go home`, 200, 200);
            global.ctx.font = " bold 10px sans-serif";
            global.ctx.fillText(`Press SPACE to restart!`, 200, 250 );
             // we pass the updated score variable that is in the pacman ibject,  we also write global, because the oacmnis in the global scope now
    }


}

export {GameWon};