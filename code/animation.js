const frames = ['char1.png', 'char2.png']; // Your animation frames
let currentFrame = 0;
const character = document.getElementById('character');

setInterval(() => {
  currentFrame = (currentFrame + 1) % frames.length;
  character.src = frames[currentFrame];
}, 400);


