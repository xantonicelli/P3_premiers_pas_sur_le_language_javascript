const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	},
]

const leftArrow = document.querySelector(".arrow_left")
const rightArrow = document.querySelector(".arrow_right")
const divDots = document.querySelector(".dots")
// récupération du nombre d'images
const nbImages = slides.length
// récupération de l'image
const img = document.querySelector(".banner-img")
// récupération du text du banner
const texteBanner = document.querySelector("#banner p")

// initialisation du carroussel
for( let index = 0; index < nbImages; index ++) {
	const span = document.createElement("span")
	if(index === 0) {
		
		span.classList.add("dot","dot_selected")

	}else{

		span.classList.add("dot")	
	}

	divDots.appendChild(span)
		
}

let i = 0

// création liste span
const listeSpan = divDots.children

//fonction d'update de l'image et du texte du slider

function updateSlider (index){
	img.setAttribute("src",`./assets/images/slideshow/${slides[index].image}`)
	texteBanner.innerHTML = slides[index].tagLine
}

rightArrow.addEventListener("click", () => {
	
	if(i === nbImages- 1 ){
		i = 0
		listeSpan[nbImages-1].classList.toggle("dot_selected")
	}else{
		i++
		listeSpan[i-1].classList.toggle("dot_selected")	
	}
	listeSpan[i].classList.toggle("dot_selected")
	
	updateSlider(i)
	
})


leftArrow.addEventListener("click", () => {
	
	if (i === 0){
		i = nbImages- 1
		listeSpan[0].classList.toggle("dot_selected")
	}else{
		i--
		listeSpan[i+1].classList.toggle("dot_selected")
	}
	listeSpan[i].classList.toggle("dot_selected")
	
	updateSlider(i)
	
})