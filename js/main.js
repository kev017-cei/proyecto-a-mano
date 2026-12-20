
/* MENÚ HAMBURGUESA */

(function(){

// Selección de los elementos del menú hamburguesa
const headerHamburguesa = document.querySelector(`.Header-hamburguesa`)
const headerUl = document.querySelector(`.Header-ul`)

// Función para abrir y cerrar el menú de navegación
const handleMenuClick = () =>{
    headerUl.classList.toggle(`isActive`)

    // Comprobamos si el menú esta abierto para actualizar el estado
    const isOpen = headerUl.classList.contains(`isActive`)
    headerHamburguesa.setAttribute(`aria-expanded`, isOpen)
}

// Si existen los elementos necesarios añadimos el evento al hacer click
if (headerHamburguesa && headerUl){
    headerHamburguesa.addEventListener(`click`, handleMenuClick)
}


/*LIGHTBOX DE IMÁGENES*/

// Selección de las imágenes que podrán abrirse en el lightbox
const images = document.querySelectorAll(`.Article-img, .Second-img, .Product-img, .Related-img`)

// Selección de los elementos del lightbox
const lightbox = document.querySelector(`.Lightbox`)
const lightboxButton = document.querySelector(`.Lightbox-button`)
const lightboxImage = document.querySelector(`.Lightbox-img`)

// Función para mostrar una imagen ampliada en el lightbox y mostrar su texto alternativo original
const handleImageClick = (image) =>{
    lightbox.classList.add(`isVisible`)
    lightboxImage.src = image.src
    lightboxImage.alt = image.alt
}

// Función para cerrar el lightbox
const handleLightboxClose = () =>{
    lightbox.classList.remove(`isVisible`)
}

// Comprobamos que existen los elementos necesarios antes de añadir eventos
if (lightbox && lightboxButton && lightboxImage){

    // Añadimos un evento al hacer click para cada imagen
    images.forEach((image) => image.addEventListener(`click`, () =>
    handleImageClick(image)))

    // Añadimos el evento para cerrar el lightbox
    lightboxButton.addEventListener(`click`, handleLightboxClose)

    // Cerrar lightbox pulsando la tecla Escape
    document.addEventListener(`keydown`, (event) =>{
        if (event.key === `Escape` && lightbox.classList.contains(`isVisible`)){
            handleLightboxClose()
        }
    })
}

})()