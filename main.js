
/** @type {HTMLCanvasElement} */
const canvas = document.querySelector("canvas");


/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");


/** @type {() => void} */
const adjustCanvasSize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}


/**
 * Draws a filled circle in the center of the canvas.
 * 
 * @param {number} radius - The radius of the circle
 * @param {string} color - The fill color of the circle (any valid CSS color string).
 * @returns {void}
 */
const drawCircleOnTheCenterOfTheCanvas = (radius, color) => {
    const x_coordinate = canvas.width / 2;
    const y_coordinate = canvas.height / 2;
    const start_angle = 0;
    const end_angle = 2 * Math.PI;

    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x_coordinate, y_coordinate, radius, start_angle, end_angle);
    ctx.fill();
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

    /**
     * Because the canvas size is reset when the window resize event is triggered, 
     * everything that was previously drawn will disappear, so we need to redraw it
     */
    drawCircleOnTheCenterOfTheCanvas(40, "#FFF")
})


/**
 * Drawing a circle when the page is loaded 
 */
drawCircleOnTheCenterOfTheCanvas(40, "#FFF")


