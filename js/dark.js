let body = document.querySelector('body')
let darkBtm =document.querySelector('.dark__mode')
let lightMode = document.querySelector('.light__mode')


darkBtm.addEventListener('click' , ()=>{
    body.classList.toggle("dark-mode")
    lightMode.classList.toggle('hidden')
    darkBtm.classList.toggle('hidden')
})

lightMode.addEventListener('click' , () => {
     body.classList.toggle("dark-mode")
    lightMode.classList.toggle('hidden')
    darkBtm.classList.toggle('hidden')
})