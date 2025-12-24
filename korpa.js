document.addEventListener("DOMContentLoaded", function() {
    function ispisKorpe() {
        let korpa = JSON.parse(localStorage.getItem("korpa")) || [];
        let korpaDiv = document.getElementById("korpa");
        let lang = localStorage.getItem('language');
        
        if(lang == 'serbian'){
        korpaDiv.innerHTML = `<h2 style="text-align: center;">Vaša korpa</h2>
        <div class="line line-carousel"></div>`; 

        korpa.forEach((item, index) => {
            let jeloDiv = document.createElement("div");
            jeloDiv.classList.add("jelo-item");

            
            jeloDiv.innerHTML = `
                ${item.naziv} - ${item.porcija === 'mala' ? 'Mala porcija' : 'Velika porcija'} X 
                <input type="number" value="${item.kolicina}" min="1" class="quantity-input" data-index="${index}">
                <button class="remove-button" data-index="${index}">Ukloni</button>
            `;

            korpaDiv.appendChild(jeloDiv);
        });
    }else{
        korpaDiv.innerHTML = `<h2 style="text-align: center;">Your basket</h2>
        <div class="line line-carousel"></div>`; 

        korpa.forEach((item, index) => {
            let jeloDiv = document.createElement("div");
            jeloDiv.classList.add("jelo-item");

            
            jeloDiv.innerHTML = `
                ${item.naziv} - ${item.porcija === 'mala' ? 'Small portion' : 'Big portion'} X 
                <input type="number" value="${item.kolicina}" min="1" class="quantity-input" data-index="${index}">
                <button class="remove-button" data-index="${index}">Ukloni</button>
            `;

            korpaDiv.appendChild(jeloDiv);
        });
    }

        
        document.querySelectorAll(".quantity-input").forEach(input => {
            input.addEventListener("change", function() {
                let index = this.dataset.index;
                korpa[index].kolicina = this.value;
                localStorage.setItem("korpa", JSON.stringify(korpa));
            });
        });

        document.querySelectorAll(".remove-button").forEach(button => {
            button.addEventListener("click", function() {
                let index = this.dataset.index;
                korpa.splice(index, 1); 
                localStorage.setItem("korpa", JSON.stringify(korpa));
                ispisKorpe();
            });
        });
    }

    ispisKorpe();
});