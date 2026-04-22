var box = document.querySelector(".box");

box.addEventListener("mousemove", function(dir){
    document.body.style.setProperty("--x", dir.x + "px");
    document.body.style.setProperty("--y", dir.y + "px");
})