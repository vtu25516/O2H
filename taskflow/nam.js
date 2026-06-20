const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML = "☀️";
    }else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML = "🌙";
    }

});

document.getElementById("contactForm").addEventListener("submit",(e)=>{

e.preventDefault();

let valid=true;

const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();

document.getElementById("nameError").innerText="";
document.getElementById("emailError").innerText="";
document.getElementById("messageError").innerText="";

if(name===""){
document.getElementById("nameError").innerText="Name Required";
valid=false;
}

let pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!pattern.test(email)){
document.getElementById("emailError").innerText="Invalid Email";
valid=false;
}

if(message===""){
document.getElementById("messageError").innerText="Message Required";
valid=false;
}

if(valid){
alert("Form Submitted Successfully");
}

});

async function loadPosts(){

const loading=document.getElementById("loading");

try{

const response=await fetch("https://jsonplaceholder.typicode.com/posts");

const data=await response.json();

loading.style.display="none";

const posts=document.getElementById("posts");

data.slice(0,6).forEach(post=>{

posts.innerHTML+=`
<div class="post">
<h3>${post.title}</h3>
<p>${post.body}</p>
</div>
`;

});

}catch(error){

loading.innerHTML="Error Loading Data";

}

}

loadPosts();

