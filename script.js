/*carrosel*/
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;

function showSlide(index) {
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    
    if (index < 0) {
        currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }

    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}


showSlide(0);


prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
});


dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        showSlide(i);
    });
});

setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

/*modo escuro*/
const modoEscuroBtn = document.getElementById("dark-mode-toggle");
const body = document.body;

modoEscuroBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
        modoEscuroBtn.textContent = "🌙";
    } else {
        modoEscuroBtn.textContent = "☀️";
    }
});


