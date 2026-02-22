const gameboard = (() => {
    let gameboard = new Array(9);
    gameboard.fill("  ");
    let capacity = 0;

    const mark = (mark, x, y) => {
        if (gameboard[y*3 + x] == "  ") {
            gameboard[y*3 + x] = mark;
            capacity++;
        }
    }

    const clear = () => {
        gameboard.fill("  ");
        capacity = 0;
    }

    const get = (x, y) => {
        return gameboard[y*3 + x];
    }

    const isFull = () => {
        return capacity == 9;
    }

    return {mark, clear, get, isFull};
}) ();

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
        return mark;
    }

    return {increaseScore, getScore, getMark, mark};

}

const game = (
    (gameboard) => {
        console.log("PLAYING");

        let player1 = player("p1", "X");
        let player2 = player("p2", "O");

        function checkLine(x, y, xv, yv) {
            let ref = gameboard.get(x, y);
            if (ref == "  ") return "none";
            while (x < 3 && y < 3 && x >=0 && y >=0) {
                if (gameboard.get(x, y) != ref) {return "none"};
                x+=xv;
                y+=yv;
            }
            console.log();
            console.log();
            console.log();
            return ref;
        }

        function checkWin() {
            for (let y = 0; y < 3; y ++) {
                if (checkLine(0, y, 1, 0) != "none") return checkLine(0, y, 1, 0);
            }
            for (let x = 0; x < 3; x ++) {
                if (checkLine(x, 0, 0, 1) != "none") return checkLine(x, 0, 0, 1);
            }
            if (checkLine(0, 0, 1, 1) != "none") return checkLine(0, 0, 1, 1);
            if (checkLine(2, 2, -1, 1) != "none") return checkLine(2, 2, -1, 1);
            if (gameboard.isFull()) return "tie";
            return "none";
        }

        while (player1.getScore() < 3 && player2.getScore() < 3) {
            let won;
            while ((won = checkWin()) == "none") {
                player1.mark(gameboard, Number(prompt("Player1 Choose X")), Number(prompt("Player1 Choose Y")));
                player2.mark(gameboard, Number(prompt("Player2 Choose X")), Number(prompt("Player2 Choose Y")));
                for (let i = 0; i < 3; i++) {
                    console.log(`${gameboard.get(0, i)} ${gameboard.get(1, i)} ${gameboard.get(2, i)}`);
                    console.log("--------------------");
                }
                if (prompt("Cancel?")=="yes") return;
            }
            if (won == player1.getMark()) {player1.increaseScore();}
            else if (won == player2.getMark()) {player2.increaseScore();}
            gameboard.clear();
        }
    }
) (gameboard);

