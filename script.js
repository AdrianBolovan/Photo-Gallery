const imgArray = [
    "img/array-img/botswana.png", 
    "img/array-img/burkinafaso.png",
    "img/array-img/burundi.png",
    "img/array-img/congo-soukus.png",
    "img/array-img/comors.png",
    "img/array-img/eritreea.png",
    "img/array-img/ethiopian-coffee-ceremony.png",
    "img/array-img/gabun.png",
    "img/array-img/lesotho.png",
    "img/array-img/rwanda.png",
    "img/array-img/somalia-port.png",
    "img/array-img/swasiland-dance.png"];

const titlesArray = ["Botswana", "Burkina Faso", "Burundi", "Congo", "The Gomore Islands", "Erithrea", "Ethiopia", "Gabon", "Lesotho", "Rwanda", "Somalia", "Swasiland"];
const descriptionArray = ["Botswana is famous for its incredible wildlife, including elephants, meerkats, and vast protected areas. One particularly interesting cultural tradition is the game of stalking, a traditional children’s game designed to teach patience, observation, and stealth. It’s deeply rooted in Botswana’s rural lifestyle and reflects the skills historically needed for survival in the Kalahari environment.", 
"Burkina Faso is one of the most linguistically diverse countries in West Africa. The most widely spoken native language is Mooré. French and English are both working languages. An unique cultural element is the architecture and artistic decoration of certain ethnic groups, such as the Kassena people in Tiébélé, who create elaborately painted mud houses, an iconic cultural symbol of Burkina Faso.", 
"One of Burundi’s most distinctive cultural traditions is storytelling, a favorite pastime and a key way history and values are passed down through generations. The Royal Drummers of Burundi is also a specific tradition of the place. Drumming is deeply tied to royal ceremonies, community identity, and storytelling. Performances combine powerful rhythms, acrobatics, and choreographed movement, making it one of the most recognizable cultural symbols of the country.", 
"Congo is located in west‑central Africa, with a population of 6,2 million people. Official language is French but Lingala and Kituba are also recognized as national languages. One of the most distinctive cultural elements is the country’s traditional music and dance, especially the style known as Soukous.", 
"The Comoros Islands form a volcanic archipelago in the Indian Ocean. There are three official languages: Comorian, Arabic and French. One of the most distinctive cultural traditions is the “Great Wedding”. It is a major life event ceremony involving the entire community. It includes rituals, music, dance, gift exchange, and lineage participation. This ritual reflects the island's matrilineal social structure, where property and family identity pass through women.", 
"Eritrea is linguistically diverse and has no single official language. Recognized and widely used languages include: Tigrinya, Tigre, Arabic, plus several others such as Afar, Saho, Bilen, Kunama, and Nara.Another unique aspect is the fusion of architectural styles in cities like Asmara, where Italian colonial modernism blends with local influences.", 
"Ethiopia is the second most populous country in Africa, with a population of about 110 million people. One of Ethiopia’s most iconic traditions is the Ethiopian coffee ceremony, a ritual that symbolizes hospitality, respect, and community. It reflects Ethiopia’s identity as the birthplace of coffee. Another uniquely Ethiopian cultural element is the eskista, a traditional shoulder dance involving rapid, rhythmic shoulder and chest movements—unlike any other dance style in the world.", 
"Gabon is home to over 40 ethnic groups, each with its own cultural identity.One particularly distinctive tradition is the ceremonial practices of the Fang people, which include rituals centered around the rainforest, considered a sacred source of life.The most iconic Gabonese dish is Poulet nyembwe. This is a rich, flavorful chicken stew made with palm nut sauce, called nyembwe.", 
"Lesotho has two official languages: Sesotho and English. Sesotho is spoken by over 95% of the population, making Lesotho one of the most linguistically unified countries in Africa. A culturally distinctive tradition in Lesotho is the Basotho blanket culture. The Basotho blanket is a thick, patterned wool blanket worn like a cloak. It is used in daily life, ceremonies, and rites of passage.", 
"Rwanda is famously known as the “Land of a Thousand Hills” because of its dramatic rolling highland. Rwanda has  four official languages: Kinyarwanda, English, French and Swahili. A distinctive cultural tradition is the rugo, the traditional Rwandan homestead. A rugo consists of several beehive shaped houses inside a fenced compound and it represents Rwanda’s communal lifestyle and the importance of extended family.", 
"A deeply rooted cultural tradition in Somalia is the importance of clan and kinship networks. Somali society is structured around clan-family lineages, which historically shaped politics, social identity, and community life. Somali cultural element is the historic coastal trading culture. Ancient ports like Zeila and Mogadishu were major hubs connecting Africa with Arab, Persian, and Indian traders as early as the 1st century AD. This long maritime tradition shaped Somali cuisine, architecture, and social customs.", 
"Official languages in Swasiland are siSwati and English.Swasiland is famous for its rich cultural ceremonies, especially the vibrant traditional dances that play a major role in community life.One of the most iconic traditions is the Reed Dance (Umhlanga), where thousands of young women gather to celebrate purity, unity, and cultural pride."];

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





