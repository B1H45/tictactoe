const gameboard = (() => {
    let gameboard = new Array(9);
    gameboard.fill("  ");
    let capacity = 0;

    const mark = (mark, x, y) => {
        if (gameboard[y * 3 + x] == "  ") {
            gameboard[y * 3 + x] = mark;
            capacity++;
            return true;
        }
        return false;
    }

    const markI = (mark, i) => {
        if (gameboard[i] == "  ") {
            gameboard[i] = mark;
            capacity++;
            return true;
        }
        return false;
    }

    const clear = () => {
        gameboard.fill("  ");
        capacity = 0;
    }

    const get = (x, y) => {
        return gameboard[y * 3 + x];
    }

    const getI = (i) => {
        return gameboard[i];
    }

    const isFull = () => {
        return capacity == 9;
    }



    return { mark, markI, clear, get, getI, isFull };
})();

const player = (name, symbol) => {
    let score = 0;

    const increaseScore = () => {
        score++
    }

    const getScore = () => {
        return score;
    }

    function mark(gameboard, x, y) {
        gameboard.mark(symbol, x, y);
    }

    const getMark = () => {
        return symbol;
    }

    return { increaseScore, getScore, getMark, mark };

}

const display = ((gameboard) => {

    const boardDisplay = document.querySelector("#gameboard");
    const msgDisplay = document.querySelector("#message");

    // let cellsActive;
    // let cellClicked;
    
    const boardCells = Array.from(boardDisplay.children);

    // for (let i = 0; i < boardCells.length; i++) {
    //     boardCells[i].addEventListener("click", () => {
    //         cellClicked = i;
    //     });
    // }

    async function getInput(gameState) {
        return new Promise(resolve => {
            if (gameState == "X" || gameState == "O") {
                boardDisplay.addEventListener("click", (e) => {
                    resolve(boardCells.indexOf(e.target));
                }, {once:true});
            }
        });

    }

    function update() {
        for (let i = 0; i < boardCells.length; i++) {
            switch (gameboard.getI(i)) {
                case "X":
                    boardCells[i].textContent = "X";
                    break;
                case "O":
                    boardCells[i].textContent = "O";
                    break;
                case "  ":
                    boardCells[i].textContent = "";
                    break;
            }
        }
    }

    return {update, getInput};
}) (gameboard);

const game = ((gameboard, display) => {

    let player1 = player("p1", "X");
    let player2 = player("p2", "O");

    function checkLine(x, y, xv, yv) {
        let ref = gameboard.get(x, y);
        if (ref == "  ") return "none";
        let arr = new Array();

        while (x < 3 && y < 3 && x >= 0 && y >= 0) {
            arr.push(gameboard.get(x, y));
            arr.push(x);
            arr.push(y);
            arr.push("   ");
            if (gameboard.get(x, y) != ref) { return "none" };
            x += xv;
            y += yv;

        }
        console.log("LINE: " + arr);
        return ref;
    }

    function checkWin() {
        console.log("check rows");
        for (let y = 0; y < 3; y++) {
            if (checkLine(0, y, 1, 0) != "none") return checkLine(0, y, 1, 0);
        }
        console.log("check cols");
        for (let x = 0; x < 3; x++) {
            if (checkLine(x, 0, 0, 1) != "none") return checkLine(x, 0, 0, 1);
        }
        console.log("check diags");
        if (checkLine(0, 0, 1, 1) != "none") return checkLine(0, 0, 1, 1);
        if (checkLine(2, 0, -1, 1) != "none") return checkLine(2, 0, -1, 1);
        console.log("check tie");
        console.log();
        if (gameboard.isFull()) return "tie";
        return "none";
    }

    async function play() {
        let gameState;
        let won;
        while (player1.getScore() < 3 && player2.getScore() < 3) {
            gameState = "X";
            won = "none";
            while (won == "none") {
                const spot = await display.getInput(gameState);
                const successfulMark = gameboard.markI(gameState, spot);
                display.update();
                if (successfulMark) {
                    if (gameState == "X") gameState = "O";
                    else gameState = "X";
                }
                won = checkWin();
            }
            if (won == player1.getMark()) { player1.increaseScore(); }
            else if (won == player2.getMark()) { player2.increaseScore(); }
            gameboard.clear();
            display.update();
            console.log(player1.getScore());
            console.log(player2.getScore());
        }

    }

    return {play};
}
)(gameboard, display);

game.play();