
(function(){

const headerHamburguesa = document.querySelector(`.Header-hamburguesa`)
const headerUl = document.querySelector(`.Header-ul`)

const handleMenuClick = () =>{
    headerUl.classList.toggle(`isActive`)
    const isOpen = headerUl.classList.contains(`isActive`)
    headerHamburguesa.setAttribute(`aria-expanded`, isOpen)
}

if (headerHamburguesa && headerUl){
    headerHamburguesa.addEventListener(`click`, handleMenuClick)
}


const images = document.querySelectorAll(`.Article-img, .Second-img, .Product-img, .Related-img`)
const lightbox = document.querySelector(`.Lightbox`)
const lightboxButton = document.querySelector(`.Lightbox-button`)
const lightboxImage = document.querySelector(`.Lightbox-img`)

const handleImageClick = (image) =>{
    lightbox.classList.add(`isVisible`)
    lightboxImage.src = image.src
}

const handleLightboxClose = () =>{
    lightbox.classList.remove(`isVisible`)
}

if (lightbox && lightboxButton && lightboxImage){
    images.forEach((image) => image.addEventListener(`click`, () =>
    handleImageClick(image)))

    lightboxButton.addEventListener(`click`, handleLightboxClose)
}

})()