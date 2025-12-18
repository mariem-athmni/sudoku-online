var numSelected = null;
var tileSelected = null;
var errors = 0;
var gameOver = false;

var mediumBoard = [
    "53--7----",
    "6--195---",
    "-98----6-",
    "8---6---3",
    "4--8-3--1",
    "7---2---6",
    "-6----28-",
    "---419--5",
    "----8--79"    
]

var mediumSolution = [
    "534678912",
    "672195348",
    "198342567",
    "859761423",
    "426853791",
    "713924856",
    "961537284",
    "287419635",
    "345286179"
]


window.onload = function() {
    setGame();
}

function setGame() {
    //Digits 1-9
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
            if (mediumBoard[r][c] != "-") {
                tile.innerText = mediumBoard[r][c];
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
            document.getElementById("mediumBoard").append(tile);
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

        if (mediumSolution[r][c] == numSelected.id) {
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
        
            document.getElementById("mediumBoard").classList.add("board-over");
            document.getElementById("gameOverModal").style.display = "flex";
        }
    
}

function startGame(level) {
    window.location.href = level + ".html";
}   

document.getElementById("tryAgainBtn").addEventListener("click", function(e){
    e.preventDefault(); 
    window.location.reload(); 
});
