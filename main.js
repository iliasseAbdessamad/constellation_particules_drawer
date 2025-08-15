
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


/**
 * Draws a filled circle in the center of the canvas.
 * 
 * @param {number} radius - The radius of the circle
 * @param {string} color - The fill color of the circle (any valid CSS color string).
 * @returns {void}
 */
const drawFilledCircle = (radius, color) => {
    const x_coordinate = mouse.x;
    const y_coordinate = mouse.y;
    const start_angle = 0;
    const end_angle = 2 * Math.PI;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x_coordinate, y_coordinate, radius, start_angle, end_angle);
    ctx.fill();
}


/**
 * @type {() => void} - Creates an animation loop
 */
const animate = () => {
    //clearing the entire canvas element
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawFilledCircle(40, "#FFF")
    requestAnimationFrame(animate);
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
 * Draws a circle on the canvas each time the user clicks on it.
 */
canvas.addEventListener("click", function(e){
    mouse.x = e.x;
    mouse.y = e.y ;
    console.log("click");
})


/**
 * Draws a circle each time the mouse moves over the canvas  
 */
canvas.addEventListener("mousemove", function(e){
    mouse.x = e.x;
    mouse.y = e.y;
    console.log("mouseover");
})


animate();