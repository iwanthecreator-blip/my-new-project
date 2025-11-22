const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        handleInput(value); // Panggil fungsi utama logika
    });
});
function handleInput(value) {
    if (value === 'AC') {
        display.value = '0';
    } else if (value === 'DEL') {
        display.value = display.value.slice(0, -1) || '0';
    } else if (value === '=') {
        try {
            // Hati-hati menggunakan eval() dalam proyek yang sensitif
            display.value = eval(display.value); 
        } catch (error) {
            display.value = 'Error';
        }
    } else {
        if (display.value === '0' && value !== '.') {
            display.value = value;
        } else {
            display.value += value;
        }
    }
}