const nieBtn = document.getElementById("btnNIE")
const takBtn = document.getElementById("btnTAK")
let i = 0;
    nieBtn.style.left = `0px`
    nieBtn.style.top = `0px`
nieBtn.addEventListener("mouseenter", () => {
    
let height = window.innerHeight;
let width = window.innerWidth;
    console.log(height)

    nieBtn.style.position = "absolute"

let nieTop = Math.floor(Math.random() * (height - nieBtn.offsetHeight));
let nieLeft = Math.floor(Math.random() * (width - nieBtn.offsetWidth));

    nieBtn.style.left = `${nieLeft}px`
    nieBtn.style.top = `${nieTop}px`

    if( i == 10){
        takBtn.style.transform = `scale(1.5)`
        nieBtn.remove()
    }else{i++}
})