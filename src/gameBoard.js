import Ship from "./ship.js";

export default class gameBoard {
  constructor(size = 8) {
    this.size = size;
    this.ships = [];
    this.missedShots = [];
  }

  placeShips(length, cordinates, isHorizontal = true) {
    const newShip = new Ship(length);
    const positions = [];

    for (let i = 0; i < length; i++) {
      let x = cordinates[0];
      let y = cordinates[1];

      if (isHorizontal) {
        x += i;
      } else {
        y += i;
      }
      positions.push([x, y]);
    }
    newShip.positions = positions;
    this.ships.push(newShip);
    return newShip;
  }

  receiveAttack(cordinates) {
    for (const ship of this.ships) {
      for (let i = 0; i < ship.positions.length; i++) {
        const [x, y] = ship.positions[i];

        if (x === cordinates[0] && y === cordinates[1]) {
          ship.hit();
          return "hit";
        }
      }
    }
    this.missedShots.push(cordinates);
    return "miss";
  }

  allShipsHaveBeenSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }
}
