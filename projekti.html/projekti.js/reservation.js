
let forma = document.getElementById("reservationForm");
let popup = document.getElementById("popup");

forma.addEventListener("submit", function(event) {

    event.preventDefault();

    popup.style.display = "flex";

});

function mbyllPopup() {

    popup.style.display = "none";

    forma.reset();

}
