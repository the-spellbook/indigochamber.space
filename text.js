
let options = {
    disableTouchActions: false, 
    freeRotation: true
}

let mouseTimer = 0;
let textTimer = 0;
let dollsongbio = 'dfg';

function setup() {
    noCursor();
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('texty');  // Attach canvas to the div
    canvas.style('position', 'fixed');  // Ensure canvas is fixed
    canvas.style('top', '0');  // Align the canvas to the top of the page
    canvas.style('left', '0');  // Align the canvas to the left of the page
    canvas.style('z-index', '-1');  // Put the canvas behind the content
    frameRate(60);
    dollsongbio = 'dollsong tells the story of a beautiful doll who, at first, seems to invite you into a surrealistic dreamworld. but when the cracks start showing, the dream turns out to be hiding something darker and more insidious. this track is a documentation of my gender transition, my struggles and thoughts about gender and identity in general, and the pressure society puts on us to conform to their bullshit ideals. originally written for stage, i wrote it earlier this year, when i was still coping with a lot more shame and fear surrounding my transition. i feel like i managed to release a lot of that when i first performed it live earlier this year. i made the track using circuitbent yamaha synths and some thrifted percussion instruments, and most of it was recorded in one big continuous take.';
}

function draw() {
    if (mouseTimer % 3 == 0) {
        if (textTimer >= dollsongbio.length) {textTimer = 0
        }
        console.log(textTimer);
        fill(255);
        textSize(30);
        textFont('Perpetua');
        text(dollsongbio.charAt(textTimer), mouseX, mouseY);
        textTimer += 1;
    };
};


function mouseMoved() { 
    mouseTimer += 1;
}

function windowResized() { resizeCanvas(windowWidth, windowHeight);
}

