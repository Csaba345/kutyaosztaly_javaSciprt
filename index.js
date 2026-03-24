import { megjelenit } from "./kartya.js"
import Kutya from "./Kutya.js"

const kutya={
    kep:"kepek/kutya.webp" ,
    nev:"Morzsi"
            
}

const szuloElem=document.querySelector(".tarolo")

const dog=new Kutya(kutya,szuloElem)
console.log(dog)
//dog.megjelenit()

console.log(dog.szuloElem)
console.log(dog.obj)//obj privát adattag
console.log(dog.getObj())

const kutya2={
    kep:"kepek/Bodri.webp" ,
    nev:"Bodri"
            
}
const dog2=new Kutya(kutya2,szuloElem)
dog2.setObj("oltott")
dog.setObj("nem oltott")