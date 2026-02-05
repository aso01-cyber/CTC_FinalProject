// Define the global variables.
// Create an array to store words from the p5 homepage statement.
let words = ['art', 'is', 'just', 'a', 'headache', 'for', 'creatives',
  'welcome', 'with', 'a', 'focus', 'on', 'making', 'frienships', 'accessible', 'and',
  'inclusive', 'for', 'artists', 'designers', 'educators', 'beginners', 'and',
  'anyone', 'else!', 'you', 'people', "can't", 'do', 'anything', 'meme', 
  'lmfao', 'am', 'employed', 'freaky', "i'm", 'a', 'sad', 'chud', 'right',
  'now', 'like', "everyone's", 'acting', 'like', 'i', 'killed', 'their',
  'dog', 'like', 'shut', 'the', 'hell', 'up', 'surrounded', 'by', 'idiots', 'highkenuinely',
  'if', "you're", 'reading', 'this', 'i', 'swear', "i'm",
  'fine', 'cali', 'people', 'are', 'lowkey', 'so', 'fake', 'yikes', 'hello',
  'i', 'want', 'malatang', 'so', 'bad', 'i', 'lowkey', 'starve', 'at',
  'this', 'fuckass', 'school', 'lol', 'gg', 'i', 'need', 'more','words', 'for', 'this', 'journal','lol', 'i', 'love',
   "zutomayo's", 'new', 'song', "it's", 'so', 'friggin', 'peak', 'my', 'stomach', 'hurts', 'ouch',
"i'm", 'supposed', 'to', 'be', 'portfolio', 'maxxing', 'but', "i'm", 'tryna',
'make', 'this', 'project', 'look', 'good', 'uh', 'bruh'];

// Set the amount of words to be drawn on the canvas,   as
// well as the starting hue value. Declare the position variable,
// which will be used to randomly start the word selection in the array.
let wordCount = 15;
let hue;
let position;

function setup() {
  describe(
    'A random series of words related to p5.js scattered onto the canvas.'
  );

  // Import the selected font style defined in the canvas's style.css file.
  textFont('Courier New');

  createCanvas(windowWidth, windowHeight); // Full page canvas
  
  // Set the text alignment to center and set the color mode to HSB.
  textAlign(CENTER);
  colorMode(HSB);

  // Define hue as a random value.
  hue = random(120, 360);
  

  // Define the random starting point for selecting the words in the
  // array.
  position = floor(random(0, words.length - wordCount));

 

  // Draw as many words as set with the words variable in the
  // canvas in random positions.
  for (let i = 0; i < 20; i++) {
    textSize(random(16, 48));
    fill(hue, 200, random(50, 95));
    text(random(words), random(width), random(height));
    noStroke();


  }
}