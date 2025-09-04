import Player from "../src/player.js";
import gameBoard from "../src/gameBoard.js";

test("human player can attack opponent board", () => {
  const player = new Player("Ife");
  const opponent = new Player("Emma");

  opponent.board.placeShips(2, [0, 0], true);

  expect(player.attackPlay(opponent.board, [0, 0])).toBe("hit");
  expect(opponent.board.receiveAttack([5, 5])).toBe("miss");
});

test("computer player makes a random attack", () => {
  const computer = new Player("Deepseek-AI", true);
  const human = new Player("Ife");

  human.board.placeShips(3, [1, 1], false);

  const result = computer.attackPlay(human.board);
  expect(["hit", "miss"]).toContain(result);
});
