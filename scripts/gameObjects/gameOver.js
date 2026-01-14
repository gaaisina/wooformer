import { global } from "../global.js";


class GameOver {
   
    draw = function () {

    
            // global.ctx.fillStyle = "white";
            // global.ctx.fillRect(0, 0,global.canvas.width, global.canvas.height);
            global.ctx.fillStyle = "black";
            global.ctx.font = " bold 50px sans-serif";
            global.ctx.fillText(`Ooops, you lost all lives!`, global.canvas.width / 2 - 350, 200 );
            global.ctx.font = " bold 50px sans-serif";
            global.ctx.fillText(`Press SPACE to restart!`, global.canvas.width / 2 - 350, global.canvas.height / 2);
             // we pass the updated score variable that is in the pacman ibject,  we also write global, because the oacmnis in the global scope now
    }


}

export {GameOver};