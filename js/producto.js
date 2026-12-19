(function() {
const tracklistButton = document.querySelectorAll(`.Tracklist-button`)
const tracklistAudio = document.querySelectorAll(`.Tracklist-audio`)


const handleTracklistClick = (index) =>{
        if (tracklistAudio[index].paused){
            tracklistAudio.forEach(( audio , index )=>{
                audio.pause()
                tracklistButton[index].textContent = `▶`
                tracklistButton[index].setAttribute(`aria-label`,
                    tracklistButton[index].getAttribute(`aria-label`).replace(`Pausar`, `Reproducir`))
            })

            tracklistAudio[index].play()
            tracklistButton[index].textContent = `❚❚`
            tracklistButton[index].setAttribute(`aria-label`,
                tracklistButton[index].getAttribute(`aria-label`).replace(`Reproducir`, `Pausar`))
        
        } else {
            tracklistAudio[index].pause()
            tracklistButton[index].textContent = `▶`
            tracklistButton[index].setAttribute(`aria-label`,
                    tracklistButton[index].getAttribute(`aria-label`).replace(`Pausar`, `Reproducir`))
        }
    }
tracklistButton.forEach((button, index) =>{
    button.addEventListener(`click`, () => handleTracklistClick(index))
})
})()