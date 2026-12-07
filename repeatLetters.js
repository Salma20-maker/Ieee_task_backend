function repeatLetters(word, number) {
  if (typeof word !== "string" || typeof number !== "number" || number < 1) {
    throw new Error("Invalid input");
  }
  let result = "";
  for (let i = 0; i < word.length; i++) {
    let ch = word[i];
    result += ch.repeat(number);
  }
  return result;
}
console.log(repeatLetters("Hi", 3)); 
console.log(repeatLetters("AB", 2)); 
