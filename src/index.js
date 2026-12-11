import "./styles.css";
import { BattleShip } from "./battleShip.js";

const yourFleet = document.getElementById("your-fleet");
const enemyWaters = document.getElementById("enemy-waters");
const GRID_SIZE = 10;

const game = new BattleShip();
game.initiateGame();

function createGrid(playerUI, humanPlayer) {
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      const cell = document.createElement("div");
      cell.classList.add(`cell`);
      cell.id = `cell${i}${j}`;
      if (humanPlayer) {
        let cellData = game.playerBoard.gameboard[i][j];
        if (
          cellData != null && // equality operator checks `undefined` and `null`
          typeof cellData === "object"
        ) {
          cell.classList.add("marked-cell");
        }
        playerUI.appendChild(cell);
      } else {
        let cellData = game.enemyBoard.gameboard[i][j];
        cell.addEventListener("click", () => {
          let isEnemyHit = game.enemyBoard.receiveAttack(i, j);
          if (isEnemyHit) {
            console.log(`enemy hit and cell is ${cellData}`);
            cell.style.backgroundColor = "blue";
          }
          game.takeTurn();
          console.log(`The game is taking turns. Now is ${game.turn} turns`);
          let isPlayerHit = game.checkCoordinatesBeforeAttack();
          if (isPlayerHit) {
            let cell = document.getElementById(
              `cell${isPlayerHit.coordinateX}${isPlayerHit.coordinateY}`,
            );
            console.log(`player hit and cell is ${cell}`);
            cell.style.backgroundColor = "blue";
          }
        });
        enemyWaters.appendChild(cell);
      }
    }
  }
}

createGrid(yourFleet, true);
createGrid(enemyWaters, false);
