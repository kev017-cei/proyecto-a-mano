const headerHamburguesa = document.querySelector(`.Header-hamburguesa`)
const headerUl = document.querySelector(`.Header-ul`)

console.log(headerHamburguesa)
console.log(headerUl)

headerHamburguesa.addEventListener(`click`, ()=>{
    headerUl.classList.toggle(`isActive`)
    const isOpen = headerUl.classList.contains(`isActive`)
    headerHamburguesa.setAttribute(`aria-expanded`, isOpen)
})


const images = document.querySelectorAll(`.Product-photo, .Related-photo`)
const lightbox = document.querySelector(`.Lightbox`)
const lightboxButton = document.querySelector(`.Lightbox-button`)
const lightboxImage = document.querySelector(`.Lightbox-img`)

console.log(images)
console.log(lightbox)
console.log(lightboxButton)
console.log(lightboxImage)

images.forEach(( _ , index )=>{
    images[index].addEventListener(`click`, ()=>{
        lightbox.classList.add(`isVisible`)
        lightboxImage.src = images[index].src
    })
})

lightboxButton.addEventListener(`click` , ()=>{
    lightbox.classList.remove(`isVisible`)
})



const tracklistButton = document.querySelectorAll(`.Tracklist-button`)
const tracklistAudio = document.querySelectorAll(`.Tracklist-audio`)

console.log(tracklistButton)
console.log(tracklistAudio)

tracklistButton.forEach(( _ , index )=>{
    tracklistButton[index].addEventListener(`click`, ()=>{
        if (tracklistAudio[index].paused){
            tracklistAudio.forEach(( _ , index )=>{
                tracklistAudio[index].pause()
                tracklistButton[index].textContent = `▶`
            })
            tracklistAudio[index].play()
            tracklistButton[index].textContent = `❚❚`
        } else {
            tracklistAudio[index].pause()
            tracklistButton[index].textContent = `▶`
        }
    })
})