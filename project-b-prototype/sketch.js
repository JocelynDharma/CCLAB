let trashImages = [];
let trash = [];

let showTree = false;
let treeProgress = 0;

async function setup() {
  createCanvas(800, 500);

  trashImages[0] = await loadImage("assets/trash1.png");
  trashImages[1] = await loadImage("assets/trash2.png");
  trashImages[2] = await loadImage("assets/trash3.png");
  trashImages[3] = await loadImage("assets/trash4.png");
  trashImages[4] = await loadImage("assets/trash5.png");
  //Trash
  addTrash(150, 230);
  addTrash(280, 300);
  addTrash(420, 220);
  addTrash(550, 300);
  addTrash(670, 230);
}

//New Trash
function addTrash(x, y) {
  let type = floor(random(5));

  let treeX;
  let treeY;

  // Choose a position for the tree
  if (random(1) < 0.8) {
    // Tree canopy
    treeY = random(190, 320);

    let widthAtY = map(treeY, 190, 320, 20, 150);

    treeX = random(400 - widthAtY, 400 + widthAtY);
  } else {
    // Tree trunk
    treeX = random(375, 425);
    treeY = random(300, 390);
  }

  //Tree 
  trash.push({
    x: x,
    y: y,
    treeX: treeX,
    treeY: treeY,
    type: type,
    size: random(85, 110),
  });
}

function draw() {
  background(225);

  //OUR TRASH 
  fill(0);
  textAlign(CENTER);
  textSize(30);
  textStyle(BOLD);
  text("一次性盒", 400, 90);

  // Tree transformation
  if (showTree == true) {
    treeProgress = min(treeProgress + 0.025, 1);
  } else {
    treeProgress = max(treeProgress - 0.025, 0);
  }

  // Display all the trash
  for (let i = 0; i < trash.length; i++) {
    let item = trash[i];

    // Calculate new position using lerp
    let x = lerp(item.x, item.treeX, treeProgress);
    let y = lerp(item.y, item.treeY, treeProgress);

    push();

    imageMode(CENTER);

    image(trashImages[item.type], x, y, item.size, item.size);

    pop();
  }

  //What to do: 
  fill(0);
  textStyle(NORMAL);
  textSize(15);
  textAlign(CENTER);

  if (showTree == true) {
    text("Press spacebar to go back as before", 400, 420);
  } else {
    text("Press spacebar to become a tree", 400, 420);
  }

  text("Press mouse to add trash", 400, 445);
  text("Drag your mouse", 400, 470);
}

//Adding trash
function mousePressed() {
  if (mouseY > 110 && mouseY < 400) {
    addTrash(mouseX, mouseY);
  }
}

//Drag trash
function mouseDragged() {
  if (mouseY > 110 && mouseY < 400) {
    addTrash(mouseX, mouseY);
  }
}

//To make the tree 
function keyPressed() {
  if (key === " ") {
    showTree = !showTree;
  }
}
