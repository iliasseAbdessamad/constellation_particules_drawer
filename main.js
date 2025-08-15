
/** @type {HTMLCanvasElement} */
const canvas = document.querySelector("canvas");


/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");


/** @type {() => void} */
const adjustCanvasSize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}


/** @type {object} - will hold the x and y position of the PointerEvent, to access them globaly */
const mouse = {
    x: undefined,
    y: undefined
}


/** @type {Circle[]} - An array of Circle objects */
const circles = []


/** @type {number} */
let hue = 0;


/**
 * @type {() => void} - Creates an animation loop
 */
const animate = () => {
    //clearing the entire canvas element
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    //with this technique our circles can leave trails us they move
    //ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    //ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    handleCicles();
    hue += 5;
    requestAnimationFrame(animate);
}


/**
 * @type {() => void} - updates and draws each circle object in the circles array
 */
const handleCicles = () => {
    for(let i=0; i<circles.length; i++){
        circles[i].update();
        circles[i].draw();

        for(let j=i; j<circles.length; j++){
            //the distance between circle[i] and circle[j] on X axis
            const distanceX = circles[i].x - circles[j].x;

            //the distance between circle[i] and circle[j] on Y axis
            const distanceY = circles[i].y - circles[j].y;
            
            //calculate the hypotenuse of the imaginary triangle
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

            //if the distance between 2 circles is less than 100, i will draw a line between those 2 circles 
            if(distance < 100){
                ctx.beginPath();
                
                ctx.strokeStyle = circles[i].color;
                ctx.lineWidth = circles[i].size / 10;

                //the line will start at (x, y) circle[i] coordinate:
                ctx.moveTo(circles[i].x, circles[i].y);

                //the line will end at (x, y) circle[j] coordinate:
                ctx.lineTo(circles[j].x, circles[j].y);

                ctx.stroke();

                ctx.closePath();
            }
        }

        //removes a circle object which its size is less than or equals to 0.3 from the circles array
        if(circles[i].size <= 0.3){
            circles.splice(i, 1)
            i--;
        }
    }
}


/**
 * Represents a circle
 */
class Circle {
    
    constructor(){
        this.x = mouse.x;
        this.y = mouse.y;
        
        //size property is a random value between 1 and 16
        this.size = Math.random() * 15 + 1;

        //speedX property is a random value between -1.5 and 1.5
        this.speedX = Math.random() * 3 - 1.5;

        //speedY property is a random value between -1.5 and 1.5
        this.speedY = Math.random() * 3 - 1.5;

        //each circle will remembre its color 
        this.color = `hsl(${hue} ,100% ,50%)`;
    }
    
    /**
     * Will update the x and y coordinates of the circle object 
     * @returns {void}
     */
    update(){
        this.x += this.speedX;
        this.y += this.speedY;

        if(this.size > 0.2){
            this.size -= 0.1;
        }
    }

    /**
     * draws a circle based on the circle object properties
     *
     * @returns {void}
     */
    draw(){
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
        ctx.fill();
    }
}





/**
 * this will ensure that what we draw in the canvas element, 
 * will have the exact size as it defined
 */
adjustCanvasSize();


/**
 * Each time the user resizes the window, we must affect its current size (width, and height) to the canvas element 
 */
window.addEventListener("resize", (e) => {
    adjustCanvasSize();
})



/**
 * Draws 10 circles on the canvas each time the user clicks on it.
 */
canvas.addEventListener("click", function(e){
    mouse.x = e.x;
    mouse.y = e.y ;

    for(let i=0; i<10; i++){
        circles.push(new Circle())
    }
})


/**
 * Draws 3 circle each time the mouse moves over the canvas  
 */
canvas.addEventListener("mousemove", function(e){
    mouse.x = e.x;
    mouse.y = e.y;

    for(let i=0; i<3; i++){
        circles.push(new Circle())
    }
})


animate();