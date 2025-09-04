import gameBoard from "./gameBoard.js";

export default class Player {
  constructor(name, isComputer = false, boardSize = 8) {
    this.name = name;
    this.isComputer = isComputer;
    this.board = new gameBoard(boardSize);
    this.numberOfAttacks = [];
  }

  generateRandomAttack(size) {
    let x, y, alreadyAttacked;
    do {
      x = Math.floor(Math.random() * size);
      y = Math.floor(Math.random() * size);
      alreadyAttacked = this.numberOfAttacks.some(
        ([a, b]) => a === x && b === y
      );
    } while (alreadyAttacked);
    return [x, y];
  }

  attackPlay(opponentBoard, cordinates = null) {
    if (this.isComputer) {
      cordinates = this.generateRandomAttack(opponentBoard.size);
    } else {
      if (!cordinates) {
        throw new error("Real humans must provide cordinates");
      }
    }

    /* So just incase you want to prevent duplicate attacks to the same spots */
    /*Not a necessity, but if needed uncomment */

    // const alreadyAttacked = this.attacksMade.some(
    //   ([x, y]) => x === coordinates[0] && y === coordinates[1]
    // );
    // if (alreadyAttacked) {
    //   throw new Error("This coordinate has already been attacked!");
    // }

    // this.attacksMade.push(coordinates);
    return opponentBoard.receiveAttack(cordinates);
  }
}
