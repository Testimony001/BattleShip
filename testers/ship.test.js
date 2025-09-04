import Ship from "../src/ship";

test("A ship class with different functions", () => {
  const ship = new Ship(3);
  expect(ship.length).toBe(3);
  expect(ship.hits).toBe(0);
  expect(ship.isSunk()).toBe(false);
});

test("A ship class with different functions whereas isSunk() becomes true when hits >= length", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.hits).toBe(2);
  expect(ship.isSunk()).toBe(true);
});
