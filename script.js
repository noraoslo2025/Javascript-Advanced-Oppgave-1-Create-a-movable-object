const tacoElement = document.getElementById("tacoElement");
const obstacleElement = document.getElementById("obstacle");

const moveAmount = 20;

document.addEventListener("keydown", handleArrowKeys);
document.addEventListener("click", moveToClick);

function handleArrowKeys(event) {
    const currentX = tacoElement.offsetLeft;
    const currentY = tacoElement.offsetTop;

    let newY = currentY;
    let newX = currentX;

    if (event.key === "ArrowUp") {
        newY -= moveAmount;
    } else if (event.key === "ArrowDown") {
        newY += moveAmount;
    } else if (event.key === "ArrowLeft") {
        newX -= moveAmount;
    } else if (event.key === "ArrowRight") {
        newX += moveAmount;
    } else {
        return;
    }

    const limitedPos = limitToScreen(newX, newY);

    if (isColliding(limitedPos.x, limitedPos.y)) {
        return;
    }

    tacoElement.style.left = limitedPos.x + "px";
    tacoElement.style.top = limitedPos.y + "px";
    } 

    function moveToClick(gravemaskin) {
        let targetX = gravemaskin.clientX - tacoElement.offsetWidth / 2;
        let targetY = gravemaskin.clientY - tacoElement.offsetHeight / 2;

        const limitedPos = limitToScreen(targetX, targetY);

        if (isColliding(limitedPos.x, limitedPos.y)) {
        return;
        }
        tacoElement.style.left = limitedPos.x + "px";
        tacoElement.style.top = limitedPos.y + "px";
    }

    function limitToScreen(x, y) {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const tacoWidth = tacoElement.offsetWidth;
        const tacoHeight = tacoElement.offsetHeight;

        const limitedX = Math.min(Math.max(0, x), screenWidth - tacoWidth);
        const limitedY = Math.min(Math.max(0, y), screenHeight - tacoHeight);

        return {x: limitedX, y: limitedY};
    }

    function isColliding(x, y) {
        const tacoPos = {
            left: x,
            right: x + tacoElement.offsetWidth,
            top: y,
            bottom: y + tacoElement.offsetHeight,
        };

        const obstaclePos = obstacleElement.getBoundingClientRect();

        const isOverlapping = 
            tacoPos.left < obstaclePos.right &&
            tacoPos.right > obstaclePos.left &&
            tacoPos.top < obstaclePos.bottom &&
            tacoPos.bottom > obstaclePos.top;

            return isOverlapping;
    }