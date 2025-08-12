// token.js
const vocab = {
  "<PAD>": 0,
  "<UNK>": 1,
  "<EOS>": 2,
  "Hey": 3,
  "There": 4,
  ",": 5,
  "I": 6,
  "am": 7,
  "An": 8,     // subword
  "isha": 9    // subword
};

const vocabReverse = Object.fromEntries(
  Object.entries(vocab).map(([tok, id]) => [id, tok])
);

function encode(text) {
  const tokens = [];
  for (const word of text.split(/\s+/)) {
    if (vocab[word] !== undefined) {
      tokens.push(vocab[word]);
    } else if (word === "Anisha") {
      tokens.push(vocab["An"], vocab["isha"]);
    } else {
      tokens.push(vocab["<UNK>"]);
    }
  }
  tokens.push(vocab["<EOS>"]);
  return tokens;
}

function decode(tokens) {
  let result = "";
  for (const id of tokens) {
    if (id === vocab["<PAD>"] || id === vocab["<EOS>"]) continue;

    const piece = vocabReverse[id] ?? "<UNK>";

    // If subword (e.g., starts lowercase or is part of a known split), glue it
    if (piece === "isha") {
      result += piece; // glue directly
    } else if (result === "") {
      result += piece; // first word, no space
    } else {
      result += " " + piece; // normal spacing
    }
  }
  return result;
}

const text = "Hey There , I am Anisha";
console.log("Encode:", encode(text));
console.log("Decode:", decode(encode(text)));
