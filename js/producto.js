
/* REPRODUCTOR DE CANCIONES ( PLAY / PAUSE ) */

(function() {

// Selección de todos los botones y elementos de audio
const tracklistButton = document.querySelectorAll(`.Tracklist-button`)
const tracklistAudio = document.querySelectorAll(`.Tracklist-audio`)

// Función para controlar play y pause de las canciones
const handleTracklistClick = (index) =>{
        
        // Comprobamos si la canción seleccionada está pausada
        if (tracklistAudio[index].paused){

            // Pausamos los demás audios y restablecemos los botones
            tracklistAudio.forEach(( audio , index )=>{
                audio.pause()
                tracklistButton[index].textContent = `▶`
                tracklistButton[index].setAttribute(`aria-label`,
                    tracklistButton[index].getAttribute(`aria-label`).replace(`Pausar`, `Reproducir`))
            })

            // Reproducimos la canción seleccionada
            tracklistAudio[index].play()
            tracklistButton[index].textContent = `❚❚`
            tracklistButton[index].setAttribute(`aria-label`,
                tracklistButton[index].getAttribute(`aria-label`).replace(`Reproducir`, `Pausar`))
        
        } else {

            // Pausamos la canción seleccionada
            tracklistAudio[index].pause()
            tracklistButton[index].textContent = `▶`
            tracklistButton[index].setAttribute(`aria-label`,
                    tracklistButton[index].getAttribute(`aria-label`).replace(`Pausar`, `Reproducir`))
        }
    }

// Asignamos el evento al hacer click a cada botón
tracklistButton.forEach((button, index) =>{
    button.addEventListener(`click`, () => handleTracklistClick(index))
})
})()