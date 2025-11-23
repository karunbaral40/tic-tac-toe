let boxes = document.querySelectorAll(".box"); 
let resetBtn = document.querySelector("#reset");
let newBtn = document.querySelector("#new");
let msgContainer = document.querySelector(".msg");
let winnerMsg = document.querySelector("#w");

let turnX = true; // X starts first

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

const resetGame = () => {
    turnX = true;
    enableBoxes();
};

// Box click handling
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnX){
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

// Disable all boxes
const disableBoxes = () => {
    boxes.forEach(( b) => {
        b.disabled = true;
    }
)};

// Enable all boxes (reset board)
const enableBoxes = () => {
    boxes.forEach((b) => {
        b.disabled = false;
        b.innerText = "";
    })
    msgContainer.classList.add("hide");
};

// Show winner message
const showWinner = (winner) => {
    winnerMsg.innerText = `Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// Check winner
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
            }
        }
    }
};

// Event listeners for reset and new game
newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
