const images = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const close = document.querySelector(".close");
const next = document.querySelector("#next");
const prev = document.querySelector("#prev");


let current = 0;


// Open image
images.forEach((img, index) => {

    img.addEventListener("click", () => {

        current = index;
        showImage();

        lightbox.style.display = "flex";

    });

});


// Show image
function showImage(){

    lightboxImg.src = images[current].src;

}


// Next button

next.addEventListener("click",()=>{

    current++;

    if(current >= images.length){
        current = 0;
    }

    showImage();

});


// Previous button

prev.addEventListener("click",()=>{

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    showImage();

});


// Close lightbox

close.addEventListener("click",()=>{

    lightbox.style.display="none";

});

function filterImages(category){

images.forEach(img=>{

if(category=="all" || img.classList.contains(category)){

img.style.display="block";

}

else{

img.style.display="none";

}

});

}