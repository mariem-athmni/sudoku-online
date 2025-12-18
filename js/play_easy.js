var numSelected = null;
var tileSelected = null;
var errors = 0;
var gameOver = false;

var easyBoard = [

    "--74916-5",
    "2---6-3-9",
    "-----7-1-",
    "-586----4",
    "--3----9-",
    "--62--187",
    "9-4-7---2",
    "67-83----",
    "81--45---"
]

var easySolution = [

    "387491625",
    "241568379",
    "569327418",
    "758619234",
    "123784596",
    "496253187",
    "934176852",
    "675832941",
    "812945763"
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
            if (easyBoard[r][c] != "-") {
                tile.innerText = easyBoard[r][c];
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
            document.getElementById("easyBoard").append(tile);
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
    if (!numSelected) return;
    if (gameOver) return;

    if (this.classList.contains("tile-start")) {
            return;
        } 

        let coords = this.id.split("-");
        let r = parseInt(coords[0]);
        let c = parseInt(coords[1]);

        this.classList.remove("wrong");

        if (easySolution[r][c] == numSelected.id) {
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
        
            document.getElementById("easyBoard").classList.add("board-over");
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
