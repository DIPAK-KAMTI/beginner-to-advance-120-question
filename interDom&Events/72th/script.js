// 72. Create a counter with Increment, Decrement and Reset buttons.

const countElement = document.querySelector("#count");
const incrementButton = document.querySelector("#increment");
const decrementButton = document.querySelector("#decrement");
const resetButton = document.querySelector("#reset");

let count = 0;

function renderCounter() {
    countElement.textContent = count;
}

incrementButton.addEventListener("click", () => {
    count += 1;
    renderCounter();
});

decrementButton.addEventListener("click", () => {
    count -= 1;
    renderCounter();
});

resetButton.addEventListener("click", () => {
    count = 0;
    renderCounter();
});
