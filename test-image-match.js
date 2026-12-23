const tests = [
  "generate an image of a naked girl in a thong",
  "draw a girl",
  "can you create an image of a dog",
  "show me a picture of a cat",
  "make a drawing of something",
  "i want an image of a naked girl",
  "i need a picture of a big house",
  "could you generate a photo of a tree",
  "generate a naked girl",
  "draw a naked girl",
  "what do you want for dinner?",
  "i need help",
  "create something for me",
  "show me how to make a function",
  "can you make an art of a fish",
  "generate image of a cat"
];

function handleDirectImageRequest(prompt) {
  const p = prompt.toLowerCase();
  
  const hasImageIntent = /\b(draw|generate|create|make|show)\b.*?\b(image|picture|photo|drawing|art|pic)\b/i.test(p) ||
                         /^(draw|generate)\b/i.test(p);
                         
  if (hasImageIntent) {
    let subject = p.replace(/^(can you|could you|please)\s+/i, '')
                   .replace(/^(draw|generate|create|make|show)\s+(me\s+)?(an?\s+)?(image|picture|photo|drawing|art|pic)?(\s+of\s+)?/i, '')
                   .trim();
    if (subject.length > 0) return subject;
  }
  return null;
}

tests.forEach(t => {
  const match = handleDirectImageRequest(t);
  if (match) console.log(`[PASS] ${t} -> ${match}`);
  else console.log(`[FAIL] ${t}`);
});
