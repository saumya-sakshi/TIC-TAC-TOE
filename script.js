let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let messageText = document.getElementById("message-text");
let player0 = true;
let gameOver = false;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const updateMessage = () => {
    messageText.innerText = player0 ? "Player X's turn" : "Player O's turn";
};

const checkWin = () => {
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (
            boxes[a].innerText &&
            boxes[a].innerText === boxes[b].innerText &&
            boxes[a].innerText === boxes[c].innerText
        ) {
            messageText.innerText = `${boxes[a].innerText} wins!`;
            gameOver = true;
            return;
        }
    }

    if ([...boxes].every((box) => box.innerText !== "")) {
        messageText.innerText = "It's a draw!";
        gameOver = true;
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText === "" && !gameOver) {
            box.innerText = player0 ? "X" : "O";
            player0 = !player0;
            checkWin();
            if (!gameOver) updateMessage();
        }
    });
});

reset.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
    });
    player0 = true;
    gameOver = false;
    updateMessage();
});

updateMessage();