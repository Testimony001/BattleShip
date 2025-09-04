import gameBoard from "../src/gameBoard.js";

test("place and attack ships", () => {
  const board = new gameBoard();
  board.placeShips(3, [0, 0], true); 

  expect(board.receiveAttack([0, 0])).toBe("hit");
  expect(board.receiveAttack([5, 5])).toBe("miss");
  expect(board.missedShots).toContainEqual([5, 5]);

  expect(board.allShipsHaveBeenSunk()).toBe(false);
});
