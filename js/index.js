const headerHamburguesa = document.querySelector(`.Header-hamburguesa`)
const headerUl = document.querySelector(`.Header-ul`)

console.log(headerHamburguesa)
console.log(headerUl)

headerHamburguesa.addEventListener(`click`, ()=>{
    headerUl.classList.toggle(`isActive`)
    const isOpen = headerUl.classList.contains(`isActive`)
    headerHamburguesa.setAttribute(`aria-expanded`, isOpen)
})
