const slides = document.querySelectorAll(".slide");
const gallery = document.querySelector("#gallery");
const overlay = document.querySelector(".galleryOverlay");
const imageBox = document.querySelector(".imageBox");
const img = document.querySelector(".imageBox img");
const close = document.querySelector(".imageBox span")
gallery.addEventListener("click", (event)=>{
    let curImgPath = event.target.src;
    if(curImgPath !==undefined){
        overlay.classList.add('galleryOverlayShow')
        imageBox.classList.add('imageBoxShow')
        img.src = curImgPath;
    }
})

close.addEventListener("click", ()=>{
    overlay.classList.remove('galleryOverlayShow')
    imageBox.classList.remove('imageBoxShow')

})


var counter = 0;
slides.forEach(
    (slide,index) => {
        slide.style.left =`${index * 100}%`
    }
)

const goPrev = () =>{
    if(counter>0){
         counter--
        slideImage()
}
}


const goNext = () =>{
    if(counter<slides.length-1){
        counter++
        slideImage()
}
}


const slideImage = () =>{
    slides.forEach(
        (slide) => {
            slide.style.transform = `translateX(-${counter*100}%)`
        }
    )
}

