let trashImages = [];
let currentImage = 0;
let fallingTrash = [];
let raining = false;
const totalTrash = 100;
let pollution = 0;
let warning = false;
let alarmSound;

async function setup() {
  createCanvas(800, 500);
  imageMode(CENTER);
  // Upload images
  trashImages[0] = await loadImage("assets/trash1.png");
  trashImages[1] = await loadImage("assets/trash2.png");
  trashImages[2] = await loadImage("assets/trash3.png");
  trashImages[3] = await loadImage("assets/trash4.png");
  trashImages[4] = await loadImage("assets/trash5.png");
  // Sound
  alarmSound = await loadSound("assets/sound.mp3");
}

function draw() {
  //Background
  let targetPollution = fallingTrash.length / totalTrash;
  pollution = lerp(pollution, targetPollution, 0.02);
  let cleanColor = color(205, 227, 249);
  let dirtyColor = color(80, 78, 74);
  let currentColor = lerpColor(cleanColor, dirtyColor, pollution);
  background(currentColor);

  // Earthquake
  let shakeX = 0;
  let shakeY = 0;
  if (warning) {
    shakeX = random(-8, 7);
    shakeY = random(-8, 7);
  }
  push();
  translate(shakeX, shakeY);

  // Phase 1: Click images
  if (currentImage < 5 && !raining) {
    let img = trashImages[currentImage];

    image(img, 400, 250, 200, (img.height * 200) / img.width); // ***
  }

  // Phase 2: Rain
  if (raining && !warning) {
    // First 30 pieces: slow rain
    if (fallingTrash.length < 30 && frameCount % 10 == 0) {
      addTrash(random(20, 780));
    }

    // Next 70 pieces: heavy rain
    if (
      fallingTrash.length >= 30 &&
      fallingTrash.length < totalTrash &&
      frameCount % 3 == 0
    ) {
      for (let i = 0; i < 3; i++) {
        if (fallingTrash.length < totalTrash) {
          addTrash(random(0, 800), true);
        }
      }
    }
  }

  // Move and draw trash
  for (let t of fallingTrash) {
    if (t.y < t.landY) {
      t.y += t.speed;
    }

    if (t.y > t.landY) {
      t.y = t.landY;
    }

    push();

    translate(t.x, t.y);
    rotate(t.angle);

    let shade = lerp(255, 130, pollution);
    tint(shade, shade, shade * 0.95);

    image(trashImages[t.img], 0, 0, t.size, t.h);

    pop();
  }

  noTint();

  // Check if all trash has landed
  if (fallingTrash.length == totalTrash && !warning) {
    let allLanded = true;
    for (let t of fallingTrash) {
      if (t.y < t.landY) {
        allLanded = false;
      }
    }
    if (allLanded) {
      warning = true;

      // Siren
      alarmSound.play();
    }
  }
  pop();
  // Phase 3: Warning screen
  if (warning) {
    //Background red
    fill(150, 0, 0, 120);
    rect(0, 0, 800, 500);
    //Warning
    if (frameCount % 20 < 10) {
      fill(255, 255, 0);
    } else {
      fill(255);
    }
    textAlign(CENTER, CENTER);
    textSize(55);

    text("!!! WARNING !!!", 400, 65);
    fill(255);
    textSize(40);
    text("TRASH OVERLOAD", 400, 145);

    fill(255, 230, 230);
    textSize(27);
    text("OUR PLANET IS IN DYING!", 400, 205);

    // Warning box
    fill(120, 0, 0);
    rect(100, 270, 600, 110, 15);

    fill(255);
    textSize(25);
    text("WE HAVE TO", 400, 305);

    textSize(30);
    text("DO SOMETHING!", 400, 345);

    fill(255, 255, 0);
    textSize(18);
    text("START TO ACT!!!", 400, 430);
  }
}
// Create new trash
function addTrash(x, heavy = false) {
  let n = floor(random(3));
  let size;
  if (heavy) {
    let choice = random(3);
    if (choice < 1) {
      size = random(35.7, 75.65); // *** * 85 - 95%
    } else if (choice < 2) {
      size = random(76.5, 125.8); // ***
    } else {
      size = random(127.5, 221); // ***
    }
  } else {
    let choice = random(3);
    if (choice < 1) {
      size = random(50, 90); // ***
    } else if (choice < 2) {
      size = random(90, 150); // ***
    } else {
      size = random(150, 260); // ***
    }
  }
  let img = trashImages[n];
  let h = (img.height * size) / img.width;
  let speed;
  let startY;
  if (heavy) {
    speed = random(12, 24);
    startY = random(-600, -100);
  } else {
    speed = random(3, 6);
    startY = -150;
  }
  // All trash lands at the same height
  let landY;
  if (x < 267) {
    landY = 420;
  } else if (x < 534) {
    landY = 370;
  } else {
    landY = 320;
  }
  fallingTrash.push({
    img: n,
    x: x,
    y: startY,
    speed: speed,
    size: size,
    h: h,
    landY: landY,
    angle: random(-0.3, 0.3),
  });
}
// Mouse interaction
function mousePressed() {
  // Enable audio
  userStartAudio();
  // Phase 1: Click trash images
  if (currentImage < 5 && !raining) {
    let img = trashImages[currentImage];
    let w = 700;
    let h = (img.height * 700) / img.width;
    if (
      mouseX > 400 - w / 2 &&
      mouseX < 400 + w / 2 &&
      mouseY > 250 - h / 2 &&
      mouseY < 250 + h / 2
    ) {
      currentImage++;
      if (currentImage == 5) {
        raining = true;
      }
    }
  }
}
