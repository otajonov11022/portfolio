// Matn o'zgarishi (Typewriter effekti)
const typingText = document.querySelector(".typing-text");
const professions = ["Frontend Developer", "Web Designer", "Freelancer"];
let index = 0;

setInterval(() => {
    index = (index + 1) % professions.length;
    typingText.textContent = professions[index];
}, 3000);

// Aktiv testimonialni bosganda o'zgartirish (qo'shimcha)
const boxes = document.querySelectorAll('.testimonial-box');
boxes.forEach(box => {
    box.addEventListener('click', () => {
        boxes.forEach(b => b.classList.remove('active'));
        box.classList.add('active');
    });
});