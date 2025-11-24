/**
 * @author William Lemon
 * @version 1.0.0
 * @date 2025-11-21
 * @fileoverview Ask the user for a sweater colour and give feedback based on the choice.
 */

// INPUT: Sweater colour (change this to test each scenario)
const sweaterColour: string = "red";

// CONSTANTS: Valid colours
const blue: string = "blue";
const black: string = "black";
const red: string = "red";
const white: string = "white";

// OUTPUT: Echo the colour chosen
console.log(`You selected: ${sweaterColour}`);

// PROCESS + OUTPUT RESPONSES
if (sweaterColour === black || sweaterColour === white) {
  console.log(`You have enough sweaters in this colour.`);
} else if (sweaterColour === red) {
  console.log(`This colour will look good on you.`);
  console.log(`How about a pair of jeans to go with the sweater?`);
} else if (sweaterColour === blue) {
  console.log(`This colour doesn’t go well with your eyes.`);
} else {
  console.log(`Your colour choice is invalid.`);
}

console.log("\nDone.");
