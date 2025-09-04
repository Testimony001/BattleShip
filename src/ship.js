export default class Ship {
  constructor(length) {
    this.length = length;
    this.hits = 0;
  }

  hit() {
    if (this.isSunk()) {
      return this.hits;
    } else {
      return this.hits++;
    }
  }

  isSunk() {
    if (this.length <= this.hits) {
      return true;
    }
    return false;
  }
}
