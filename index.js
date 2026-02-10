//Character Counter
    function updateCount(el) {
    const display = document.getElementById('display');
    const length = el.value.length;

    display.innerText = `${length}/50`;

    if (length > 50) {
        display.classList.add('limit-exceeded');
    } else {
        display.classList.remove('limit-exceeded');
    }}
//Simple To-Do
    const form = document.getElementById('my-form');
    const input = document.getElementById('item-input');
    const ul = document.getElementById('item-list');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const text = input.value;

        if (text.trim() !== "") {
            const li = document.createElement('li');
            li.textContent = text;
            ul.appendChild(li);

            input.value = "";
        }
    });
//Random Color Generator
const button = document.getElementById('colorBtn');

button.addEventListener('click', function() {

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const randomColor = `rgb(${r}, ${g}, ${b})`;

    document.body.style.backgroundColor = randomColor;
});

