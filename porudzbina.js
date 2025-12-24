document.addEventListener("DOMContentLoaded", function() {
    function dodajPorucenoJelo(id) {
        let card = document.querySelector(`.card[data-id="${id}"]`);
        
        let nazivJela = card.querySelector(".card-title").textContent;
        let kolicina = card.querySelector(".quantity-input").value;
        let velicinaPorcije = card.querySelector(".portion-size").value;
        

        if (isNaN(kolicina) || kolicina < 1) {
            alert("Molimo unesite kolicinu vecu od 1.");
            return;
        }

        let jelo = {
            naziv: nazivJela,
            kolicina: kolicina,
            porcija: velicinaPorcije
        };

        let korpa = JSON.parse(localStorage.getItem("korpa")) || [];
        korpa.push(jelo);
        localStorage.setItem("korpa", JSON.stringify(korpa));
        alert("Dodato u korpu!");
    }

    document.querySelectorAll(".button-card").forEach(button => {
        button.addEventListener("click", function(event) {
            event.preventDefault(); 
            let id = this.dataset.id;
            dodajPorucenoJelo(id);
        });
    });
});
