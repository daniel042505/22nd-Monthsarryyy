document.addEventListener("DOMContentLoaded", function() {
    const envelopeContainer = document.getElementById("envelope-container");
    const letterContainer = document.getElementById("letter-container");

    envelopeContainer.addEventListener("click", function() {
        envelopeContainer.style.display = "none";
        letterContainer.classList.remove("hidden");
    });
});

