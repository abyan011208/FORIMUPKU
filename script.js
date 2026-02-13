// HEART ANIMATION
function createHeart(){
  const container=document.getElementById("hearts");
  if(!container) return;

  const heart=document.createElement("div");
  heart.classList.add("heart-float");
  heart.innerHTML="💚";
  heart.style.left=Math.random()*100+"vw";
  heart.style.animationDuration=(Math.random()*3+3)+"s";
  container.appendChild(heart);

  setTimeout(()=>heart.remove(),5000);
}
setInterval(createHeart,400);

// POPUP
function showPopup(){
  document.getElementById("popup").classList.remove("hidden");
}
function closePopup(){
  document.getElementById("popup").classList.add("hidden");
}

// SLIDESHOW
const photos=[
"WhatsApp Image 2026-02-10 at 17.58.12.jpeg",
"WhatsApp Image 2026-02-10 at 21.17.59.jpeg"
];

let i=0;
let slideInterval;

function changeSlide(){
  const img=document.getElementById("slide");
  if(!img) return;
  i=(i+1)%photos.length;
  img.src=photos[i];
}

function startSlideshow(){
  slideInterval=setInterval(changeSlide,2500);
}

function stopSlideshow(){
  clearInterval(slideInterval);
}

// MODAL
function openModal(src){
  const modal=document.getElementById("imgModal");
  const modalImg=document.getElementById("modalImg");
  modal.style.display="flex";
  modalImg.src=src;
}

function closeModal(){
  const modal=document.getElementById("imgModal");
  if(modal) modal.style.display="none";
}