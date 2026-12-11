const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you! Your request has been received by Newport Hotel.");
        form.reset();
    });
}
//fick ta hjälp med denna delen, ville ha något som matchade de sidor som jag redan har och inte en hamburgarmeny.