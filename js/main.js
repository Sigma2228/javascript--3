const images = document.querySelectorAll('img')
const btn = document.getElementById('btn')
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const img = entry.target
            img.src = img.dataset.src
            observer.unobserve(img)

            img.onload = () => {
    img.classList.add('loaded')
    img.removeAttribute('data-src');
}

        }
    })
})
btn.addEventListener('click', () => {
images.forEach(img => observer.observe(img))
})
