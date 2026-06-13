document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you for registering as a volunteer!");

this.reset();

});
const form = document.getElementById("volunteerForm");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("🎉 Thank you for registering as a volunteer!");

form.reset();

});

}
const darkBtn=document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});
document.getElementById("topBtn")
.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});
const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Message sent successfully!");

contactForm.reset();

});

}