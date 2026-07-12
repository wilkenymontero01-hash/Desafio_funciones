const pintar = (elemento, color = 'green') => {
    elemento.style.backgroundColor = color;
};

const ele = document.getElementById("ele");

ele.addEventListener("click", () => {
    pintar(ele, 'yellow');
});