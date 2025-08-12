Tokenization is the process of converting text into numerical IDs (tokens) so that models can process it.
<h5>In this example:</h5>

We create a custom vocabulary of whole words, subwords, and special tokens.

We implement manual encoding (text → tokens) and decoding (tokens → text) functions.

We handle subword merging during decoding so words split into smaller pieces (e.g., "An" + "isha") are reconstructed properly.

Vocabulary
The vocabulary (vocab) maps tokens (words or subwords) to unique numeric IDs:

js
Copy
Edit
const vocab = {
  "<PAD>": 0,   // padding token
  "<UNK>": 1,   // unknown token
  "<EOS>": 2,   // end-of-sequence token
  "Hey": 3,     // whole word
  "There": 4,   // whole word
  ",": 5,       // punctuation
  "I": 6,       // whole word
  "am": 7,      // whole word
  "An": 8,      // subword
  "isha": 9     // subword
};
We also create a reverse vocabulary for decoding:




Encoding
The encode function:

Splits the input text by spaces.

If the word exists in the vocab, it’s mapped to its ID.

If the word is "Anisha", it’s split into "An" and "isha" subword tokens.

Unknown words get the <UNK> token.

Adds <EOS> at the end.


 <h3>Decoding</h3> 
The decode function:

Iterates over token IDs.

Ignores <PAD> and <EOS>.

If the token is a subword (e.g., "isha"), it’s glued directly to the previous word without a space.

Otherwise, words are separated by a space.