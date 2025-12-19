// Get the Chunk


// The goal of this coding exam is to quickly get you off the ground with string methods slice() and indexOf().
// Given myString
// startString and endString as inputs.
// Your task is to get a slice from the myString starting from the startString to the endString and log the sliced string in the console.
// Input
//    The first line of input contains a string myString
//    The second line of input contains a string startString
//    The third line of input contains a string endString
// Output
//    The output should be a single line containing the sliced string including the startString but not the endString


"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  const myString = readLine();
  const startString = readLine();
  const endString = readLine();

  // Fixed: Typo "lenght" → "length" and correct indexOf usage
  const startIndex = myString.indexOf(startString);
  const endIndex = myString.indexOf(endString, startIndex + startString.length);  // Fixed here
  
  if(startIndex === -1 || endIndex === -1) {
      console.log("");
      return;
  }
  
  const result = myString.slice(startIndex, endIndex);
  console.log(result);
}
