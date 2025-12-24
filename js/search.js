import countries from "./app.js";
import { updateUi } from "./uptade.js";

let elInput = document.querySelector(".input")
let elSelector = document.querySelector("#region")



elInput.addEventListener('input', (e)=>{
    let inputValue = e.target.value.trim()
    let filterArr = countries.filter(item => {
        let cName = item.name.toLowerCase().includes(inputValue.toLowerCase())
        let cRegion = item.name.toLowerCase().includes(inputValue.toLowerCase())
        return cName ,  cRegion
    })
    updateUi(filterArr)
})

elSelector.addEventListener('change' , (e)=>{
    let res=e.target.value 
    let filterArr = countries.filter(item=>item.region.toLowerCase() == res.toLowerCase())
    updateUi(filterArr)
})