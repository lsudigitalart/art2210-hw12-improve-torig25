function setup() {
  createCanvas(800, 800);
  

 

}

function draw() {
  background(200);
  noStroke();

  //Ellipse Shape and Number
  let centerX = width / 2;
  let centerY = height / 2;
  
  let ellipseNum = 100;
  let ellipseSize = 1200;
  
 
  for (let i = ellipseNum; i > 0; i--) {
    let currentDiameter = ellipseSize * (i / ellipseNum);

    //Colors
    if (i % 2 === 0) {
      fill(0);
    } else {
      fill(255);
    }
    
    //Ellipses
    ellipse(centerX, centerY, currentDiameter, currentDiameter);
  }
  
  noLoop()
}
  