// 1. Scroll Effect: Elements smooth oopar aayenge jab scroll karenge
window.addEventListener('scroll', revealElements);

function revealElements() {
    let reveals = document.querySelectorAll('.reveal');
    
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 150; // Kitna scroll hone par dikhe
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        } else {
            reveals[i].classList.remove('active'); // Dobara scroll up karne par hide ho jaye (optional)
        }
    }
}

// Pehli dafa page load hote hi check karne ke liye
revealElements();


// 2. Button Interactivity (Alerts)
document.getElementById('exploreBtn').addEventListener('click', function() {
    window.scrollTo({
        top: document.querySelector('.products-container').offsetTop - 70,
        behavior: 'smooth'
    });
});

// Hrr 'Order Now' button par click ka event
let orderButtons = document.querySelectorAll('.add-to-cart-btn');
orderButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        let productName = this.parentElement.querySelector('h3').innerText;
        alert('Thank you! Your order for ' + productName + ' has been received.');
    });
});
