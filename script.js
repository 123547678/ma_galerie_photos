function upDate(figure) {
    console.log("Mouse or keyboard event");

    var photo = figure.querySelector("img");

    document.getElementById("image").innerHTML = photo.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + photo.src + "')";
}

function undo() {
    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Survolez une image ou utilisez la touche Tab";
}

function addTabIndex() {
    console.log("Page loaded");

    var figures = document.querySelectorAll("figure");

    for (var i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}