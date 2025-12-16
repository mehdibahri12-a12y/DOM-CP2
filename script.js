document.addEventListener('DOMContentLoaded', function () {
    const colorBtn = document.getElementById('change-color-btn')
    const colorContainer = document.querySelector('.container')


    function randomRgbColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return 'rgb(' + r + ',' + b + ',' + g + ')'
    }

    colorBtn.addEventListener('click', function () {
        colorContainer.style.backgroundColor = randomRgbColor()
    })
})

// setInterval(function () {colorContainer.style.backgroundColor = randomRgbColor()}, 1000)
