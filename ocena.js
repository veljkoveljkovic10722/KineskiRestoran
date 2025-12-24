document.addEventListener('DOMContentLoaded', function() {
    let ratings = JSON.parse(localStorage.getItem("ratings")) || {};
    console.log(ratings);

    function prosecnaOcena(id) {
        let ocene = ratings[id];
        
        if (!ocene) {
            return 0;
        }

        let sum = 0;
        for (let i = 0; i < ocene.length; i++) {
            sum += ocene[i];
        }
        return (sum / ocene.length).toFixed(2);
    }

    function prikaziOcene(id) {
        let prosecna = prosecnaOcena(id);
        let ocenaTekst = document.querySelectorAll(`[data-id="${id}"] .ocena`);
        ocenaTekst.forEach(el => el.textContent = `⭐⭐⭐⭐⭐ ${prosecna}/5.00`);
    }

    function azurirajTopTriJela() {
        let svaJela = [];
        for (let id in ratings) {
            svaJela.push({
                id: id,
                prosecna: prosecnaOcena(id)
            });
        }
    
        svaJela.sort((a, b) => b.prosecna - a.prosecna);
    
        let topThreeDishes = svaJela.slice(0, 3);

        let topThreeHtml = [];
        for (let i = 0; i < topThreeDishes.length; i++) {
            let dish = topThreeDishes[i];
            let element = document.querySelector(`.card[data-id="${dish.id}"]`);
            if (element) {
                topThreeHtml.push(element.outerHTML);
            }
        }
    
        localStorage.setItem("topThreeHtml", JSON.stringify(topThreeHtml));
    }

    
    document.querySelectorAll("[data-id]").forEach(element => {
        let id = element.getAttribute("data-id");
        prikaziOcene(id);
    });

    document.querySelectorAll(".rate-button").forEach(rateButton => {
        rateButton.addEventListener("click", function() {
            let id = this.dataset.id;
            console.log(id);
            let card = this.closest(`.card[data-id="${id}"]`);
            let unos = card.querySelector(`.rating-input[data-id="${id}"]`);
            let ocena = parseInt(unos.value);

            if (isNaN(ocena) || ocena < 1 || ocena > 5) {
                alert("Molimo unesite ocenu između 1 i 5.");
                return;
            }

            ratings[id] = ratings[id] || [];
            ratings[id].push(ocena);
            localStorage.setItem("ratings", JSON.stringify(ratings));

            prikaziOcene(id);
            azurirajTopTriJela();
            unos.value = "";
        });
    });

    azurirajTopTriJela(); 
});
