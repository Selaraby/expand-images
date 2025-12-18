let panel = document.querySelectorAll('.panel');

panel.forEach(panel => {
    panel.addEventListener('click', () => {
        removeClass();
        panel.classList.add('is-active');
    })
})

function removeClass(){
    panel.forEach(panel =>{
        panel.classList.remove('is-active');
    })
}
