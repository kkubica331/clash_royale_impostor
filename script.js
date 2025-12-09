let score = 0;

document.getElementById("btn").onclick = function() {
    score++;
    document.getElementById("score").innerText = score;
};
