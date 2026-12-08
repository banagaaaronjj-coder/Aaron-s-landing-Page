let images = [
    "i1.png",
    "11.png",
    "14.png",
    "12.png",
    "13.png"
];

let index = 0;

let slide = document.getElementById("slide");
let prev = document.getElementById("prev");
let next = document.getElementById("next");

next.addEventListener("click", function() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];

});


prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    slide.src = images[index];

});
