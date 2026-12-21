const toastBox = document.getElementById('toast');
let toastTimer;

function showToast(message) {
    toastBox.textContent = message;
    toastBox.style.display = 'block';

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toastBox.style.display = 'none';
    }, 3000);
}

// Booking tabs
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {

        document.querySelectorAll('.tab').forEach(item => {
            item.classList.remove('active');
        });

        tab.classList.add('active');

        document.querySelector('.search-button').textContent =
            '⌕ Search ' + tab.dataset.kind;
    });
});

// Booking form
document.getElementById('bookingForm')
.addEventListener('submit', event => {
    event.preventDefault();

    const category =
        document.querySelector('.tab.active').dataset.kind;

    showToast(category + ' search submitted! Connect a booking API for live results.');
});

// Quick tools
document.querySelectorAll('.quick-tool').forEach(tool => {
    tool.addEventListener('click', () => {
        showToast(tool.dataset.message);
    });
});

// Destination packages
document.querySelectorAll('.destination-info button')
.forEach(button => {
    button.addEventListener('click', () => {
        showToast(button.dataset.place + ' package selected!');
    });
});

// Wishlist
document.getElementById('wishlistButton')
.addEventListener('click', () => {
    showToast('Wishlist opened!');
});

// Login
document.getElementById('loginButton')
.addEventListener('click', () => {
    showToast('Login / Signup demo');
});

// Budget calculator
const budgetSlider = document.getElementById('budget');
const budgetOutput = document.getElementById('budgetOutput');

function formatRupees(value) {
    return '₹' + Number(value).toLocaleString('en-IN');
}

budgetSlider.addEventListener('input', () => {
    budgetOutput.textContent =
        formatRupees(budgetSlider.value);
});

document.getElementById('calculateButton')
.addEventListener('click', () => {

    const budget = Number(budgetSlider.value);
    const type = document.getElementById('tripType').value;

    const stay = Math.round(budget * 0.35);
    const travel = Math.round(budget * 0.30);
    const food = Math.round(budget * 0.20);
    const other = budget - stay - travel - food;

    document.getElementById('budgetResult').innerHTML =
        type + ' sample estimate<br>' +
        'Stay: ' + formatRupees(stay) +
        '<br>Travel: ' + formatRupees(travel) +
        '<br>Food: ' + formatRupees(food) +
        '<br>Other: ' + formatRupees(other);
});

// Dark and light mode
document.getElementById('themeToggle')
.addEventListener('click', () => {

    document.body.classList.toggle('light');

    document.getElementById('themeToggle').textContent =
        document.body.classList.contains('light') ? '☀' : '☾';
});

// Mobile navigation
document.getElementById('menuToggle')
.addEventListener('click', () => {

    document.getElementById('navLinks')
    .classList.toggle('open');

});
