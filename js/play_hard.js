var numSelected = null;
var tileSelected = null;
var errors = 0;
var gameOver = false;

var hardBoard = [
    "--9748---",
    "7--------",
    "-2-1-9---",
    "--7---24-",
    ".64-1-59.",
    "-98---3--",
    "---8-3-2-",
    "--------6",
    "---2759--"
]

var hardSolution = [
    "519748632",
    "783652419",
    "426139875",
    "357986241",
    "264317598",
    "198524367",
    "975863124",
    "832491756",
    "641275983"
]

window.onload = function() {
    setGame();
}

function setGame() {

    for (let i = 1; i <= 9; i++) {
        let number = document.createElement("div");
        number.id = i;
        number.innerText = i;
        number.addEventListener("click", selectNumber);
        number.classList.add("number");
        document.getElementById("digits").appendChild(number);
    }  
    
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            if (hardBoard[r][c] != "-") {
                tile.innerText = hardBoard[r][c];
                tile.classList.add("tile-start");
            }
            if (r == 2 || r == 5) {
                tile.classList.add("horizontal-line");
            }
            if (c == 2 || c == 5) {
                tile.classList.add("vertical-line");
            }
            tile.addEventListener("click", selectTile);
            tile.classList.add("tile");
            document.getElementById("hardBoard").append(tile);
        }
    }
}

function selectNumber() {
    if (numSelected != null) {
        numSelected.classList.remove("number-selected");
    }
    numSelected = this;
    numSelected.classList.add("number-selected");
}

function selectTile() {
    if (!numSelected) {
            return;
        } 
    if (this.classList.contains("tile-start")) {
            return;
        } 

        let coords = this.id.split("-");
        let r = parseInt(coords[0]);
        let c = parseInt(coords[1]);

        this.classList.remove("wrong");

        if (hardSolution[r][c] == numSelected.id) {
            this.innerText = numSelected.id;
        } 
        else {
             this.innerText = numSelected.id;   
            this.classList.add("wrong");        
            errors++;
            document.getElementById("errors").innerText = errors;
        }
        if (errors >= 5) {
            gameOver = true;
        
            document.getElementById("hardBoard").classList.add("board-over");
            document.getElementById("gameOverModal").style.display = "flex";
        }
    
}

function startGame(level) {
    window.location.href = level + ".html";
}   

document.getElementById("tryAgainBtn").addEventListener("click", function(e){
    e.preventDefault(); // prevent default <a> behavior
    window.location.reload(); // reload current page
});
