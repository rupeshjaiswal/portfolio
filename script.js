const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.textContent = "☀️";
    }else{
        toggleBtn.textContent = "🌙";
    }
});

const text = "Full Stack Developer";
let index = 0;

function typeWriter() {
    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter,100);
    }
}

window.onload = typeWriter;