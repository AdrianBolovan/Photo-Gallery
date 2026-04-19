const imgArray = [
    "img/array-img/botswana.png", 
    "img/array-img/burkinafaso.png",
    "img/array-img/burundi.png",
    "img/array-img/congo.png",
    "img/array-img/comors.png",
    "img/array-img/eritreea.png",
    "img/array-img/ethiopia.png",
    "img/array-img/gabun.png",
    "img/array-img/lesotho.png",
    "img/array-img/rwanda.png",
    "img/array-img/somalia.png",
    "img/array-img/swasiland.png"];

const titlesArray = ["Botswana", "Burkina Faso", "Burundi", "Congo", "The Gomore Islands", "Erithrea", "Ethiopia", "Gabun", "Lesotho", "Rwanda", "Somalia", "Swasiland"];
const descriptionArray = ["Botswana is a wonderful land", "Burkina Faso is great", "I have heard of this country from Fara Zahar", "I had a video game with a monkey called King Congo", "The Gomore Islans make me thing an Caribbean Pirates", "I have nothing to say about Erithrea", 
"There is something interesting about Ethiopia, but I forgot it", "What's so special in Gabun?", "Lesotho means risoto", "Rwanda is the best", "Somalia still has pirates", "Swasiland is african Swiss"];

const flags = document.querySelectorAll(".flag");

let currentIndex = 0;

function addTitleToPopUp (index) {
    let title = document.getElementById("popup_title");
    title.textContent = titlesArray[index];    
}

function addImgToPopUp (index) {
    let image = document.getElementById("img_container");
    image.src = imgArray[index];   
}

function addDescriptionToPopUp (index) {
    let description = document.getElementById("description_txt");
    description.textContent = descriptionArray[index];    
}

flags.forEach ((flag, index) => {
    flag.addEventListener("click", () => {
        currentIndex = index;
        addTitleToPopUp(currentIndex);
        addImgToPopUp(currentIndex); 
        togglePopUp(currentIndex);
    });    
});

function togglePopUp () {
    const overlayBackground = document.getElementById("overlay_background");
    const popUp = document.getElementById("pop_up");
    overlayBackground.classList.toggle("d-none");
    popUp.classList.toggle("d-none");
}

document.getElementById("close_btn").addEventListener("click", () => {
    const text = document.getElementById("description_txt");
    const picture = document.getElementById("img_container");

    // If the text is visible, reset to image
    if (!text.classList.contains("d-none")) {
        text.classList.add("d-none");
        picture.classList.remove("d-none", "flip-and-hide");
        addImgToPopUp(currentIndex);
    }

    togglePopUp();
});

rightBtn();

function rightBtn () {
    document.getElementById("right_btn").addEventListener("click", () => {
        currentIndex++;
    if (currentIndex >= imgArray.length) {
        currentIndex = 0;
    }
    addTitleToPopUp(currentIndex);
    addImgToPopUp(currentIndex); 
    addDescriptionToPopUp(currentIndex);
    });
}

leftBtn();

function leftBtn () {
   document.getElementById("left_btn").addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = imgArray.length-1;
    }
    addTitleToPopUp(currentIndex);
    addImgToPopUp(currentIndex); 
    addDescriptionToPopUp(currentIndex);
    });
}

function turnImg() {
    let picture = document.querySelectorAll(".picture");
    let text = document.getElementById("description_txt");
    picture.forEach((picture) => {
        picture.classList.toggle("flip-and-hide");
    if (picture.classList.contains("flip-and-hide")) {
        setTimeout(() => {
            picture.classList.add("d-none");
            addDescriptionToPopUp(currentIndex);   
            text.classList.remove("d-none");
        }, 1000); 
    } else {
        text.classList.add("d-none");
        picture.classList.remove("d-none");
    }       
    });
}

document.getElementById("refresh_btn").addEventListener("click", turnImg);





