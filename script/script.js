const colors = document.querySelectorAll('.color');
const shoeImg = document.getElementById('shoe');

colors.forEach(color => {
    color.addEventListener('click', function() {
        document.querySelector('.color.active').classList.remove('active');
        this.classList.add('active');

        shoeImg.style.opacity = "0";
        shoeImg.style.transform = "rotate(-15deg) scale(0.8)";
        
        setTimeout(() => {
            shoeImg.src = this.getAttribute('data-img');
            shoeImg.style.opacity = "1";
            shoeImg.style.transform = "rotate(-15deg) scale(1)";
        }, 300);
    });
});