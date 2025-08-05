
document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("wordsearch");
    const ctx = canvas.getContext("2d");

    const grid = [
        "A C A T A U".split(" "),
        "D O R D O G".split(" "),
        "L E E A R R".split(" "),
        "G B E A R T".split(" "),
        "F R O G E E".split(" ")
    ];

    const cellSize = 50;

    function drawGrid() {
        ctx.font = "24px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                ctx.strokeRect(col * cellSize, row * cellSize, cellSize, cellSize);
                ctx.fillText(grid[row][col], col * cellSize + cellSize / 2, row * cellSize + cellSize / 2);
            }
        }
    }

    drawGrid();
});
