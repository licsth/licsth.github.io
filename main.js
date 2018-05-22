var main = document.getElementById("main");

main.style.backgroundImage = "url(pics/" + (1 + Math.floor(Math.random() * 5)) + ".jpg)";
document.getElementById("more").style.backgroundImage = "url(pics/" + (1 + Math.floor(Math.random() * 5)) + ".jpg)";

var mains = document.getElementsByTagName("main");

/*window.onscroll = function () {
    
    var height = document.getElementById("projects").offsetTop;
    
    if (window.pageYOffset > height / 4 && window.pageYOffset < height) {
        document.getElementById("projects").classList.add("vis");
    }
    
    if (window.pageYOffset > height + height / 4 && window.pageYOffset < height * 2) {
        document.getElementById("quals").classList.add("vis");
    }
};*/

var i = 0;
while (i < mains.length) {
    mains[i].style.top = i * 100 + "%";
    i = i + 1;
}

var footer = document.getElementsByTagName("footer")[0];

footer.style.top = mains.length * 100 + "%";

