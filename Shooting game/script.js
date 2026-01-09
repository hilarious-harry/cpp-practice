document.addEventListener("DOMContentLoaded", () => {
    const dot = document.getElementById("dot");
    const scoreDisplay = document.getElementById("score");
    const timerDisplay = document.getElementById("timer");
    const startButton = document.getElementById("start-button");
    const nextPlayerButton = document.getElementById("next-player-button");
    const showResultsButton = document.getElementById("show-results-button");
    const restartButton = document.getElementById("restart-button");
    const gameContainer = document.querySelector(".game-container");
    const endGameMessage = document.getElementById("end-game-message");
    const usernameInput = document.getElementById("username");
    const inputContainer = document.querySelector(".input-container");

    let score = 0;
    let timeLeft = 30;
    let gameInterval;
    let players = [];

    function getRandomPosition() {
        const containerRect = gameContainer.getBoundingClientRect();
        const dotSize = dot.offsetWidth;
        const maxX = containerRect.width - dotSize;
        const maxY = containerRect.height - dotSize;
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        return { x: randomX, y: randomY };
    }

    function moveDot() {
        const { x, y } = getRandomPosition();
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
    }

    function updateTimer() {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft === 0) {
            clearInterval(gameInterval);
            endGame();
        }
    }

    function endGame() {
        const playerName = usernameInput.value.trim();
        if (playerName) {
            players.push({ name: playerName, score: score });
        }

        endGameMessage.textContent = `Game over! ${playerName}, your score is ${score}.`;
        endGameMessage.style.display = 'block';

        nextPlayerButton.style.display = 'block';
        showResultsButton.style.display = 'block';
        gameContainer.style.display = 'none';
    }

    function resetGame() {
        score = 0;
        timeLeft = 30;
        scoreDisplay.textContent = score;
        timerDisplay.textContent = timeLeft;
        endGameMessage.style.display = 'none';
        startButton.style.display = 'block';
        nextPlayerButton.style.display = 'none';
        showResultsButton.style.display = 'none';
        restartButton.style.display = 'none';
        gameContainer.style.display = 'none';
        inputContainer.style.display = 'block';
        usernameInput.value = '';
    }

    function startGame() {
        if (!usernameInput.value.trim()) {
            alert("Please enter your name to start the game.");
            return;
        }

        startButton.style.display = 'none';
        nextPlayerButton.style.display = 'none';
        inputContainer.style.display = 'none';
        gameContainer.style.display = 'block';
        moveDot();
        gameInterval = setInterval(updateTimer, 1000);
    }

    function showResults() {
        let resultMessage = 'Game over! Here are the scores:\n';
        let maxScore = -1;
        let winners = [];

        players.forEach(player => {
            resultMessage += `${player.name}: ${player.score}\n`;
            if (player.score > maxScore) {
                maxScore = player.score;
                winners = [player.name];
            } else if (player.score === maxScore) {
                winners.push(player.name);
            }
        });

        if (winners.length > 1) {
            resultMessage += `\nIt's a draw between: ${winners.join(', ')}`;
        } else {
            resultMessage += `\nThe winner is ${winners[0]}`;
        }

        endGameMessage.textContent = resultMessage;
        restartButton.style.display = 'block';
    }

    dot.addEventListener("click", () => {
        score++;
        scoreDisplay.textContent = score;
        moveDot();
    });

    startButton.addEventListener("click", startGame);
    nextPlayerButton.addEventListener("click", resetGame);
    showResultsButton.addEventListener("click", showResults);
    restartButton.addEventListener("click", () => {
        players = [];
        resetGame();
    });

    // Initial reset
    resetGame();
});
