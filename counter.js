const decrement = document.getElementById('decrement');
const increment = document.getElementById('increment');
const reset = document.getElementById('reset');
const starter = document.getElementById('starter');

let count = 0;


starter.textContent = count;


decrement.addEventListener('click', function() {
    count--;
    starter.textContent = count;
});


increment.addEventListener('click', function() {
    count++;
    starter.textContent = count;
});


reset.addEventListener('click', function() {
    count = 0;
    starter.textContent = count;
});

