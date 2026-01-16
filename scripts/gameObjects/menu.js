import { global } from "../global.js";


class Menu {
    constructor() {
        this.menuImg = new Image();
        this.menuImg.src = 'images/menu.jpg'; // Use the correct path and extension!
    }
       
    draw = function () {

            global.ctx.drawImage(this.menuImg, 0, 0, global.canvas.width, global.canvas.height)
            // global.ctx.fillStyle = "beige";
            // global.ctx.fillRect(0, 0,global.canvas.width, global.canvas.height);
            // global.ctx.fillStyle = "black";
            // global.ctx.font = " bold 50px sans-serif";
            // global.ctx.fillText(`Wooformer`, global.canvas.width / 2 - 150, 200 );
            // global.ctx.font = " bold 50px sans-serif";
            // global.ctx.fillText(`Press ENTER to go for a walk!`, global.canvas.width / 2 - 350, global.canvas.height / 2 );
             // we pass the updated score variable that is in the pacman ibject,  we also write global, because the oacmnis in the global scope now
    }


}

export {Menu};