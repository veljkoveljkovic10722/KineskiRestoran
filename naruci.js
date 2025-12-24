document.addEventListener("DOMContentLoaded", function() {
    let korpa = JSON.parse(localStorage.getItem("korpa")) || [];
    let orderCount = localStorage.getItem("orderCount") || 0;
    let language = localStorage.getItem('language');

    function updateOrders() {
        let oldOrdersDiv = document.querySelector(".old-order");
        oldOrdersDiv.innerHTML = localStorage.getItem("oldOrdersHTML") || "";
    }

    updateOrders();

    document.getElementById("order-buttonRS").addEventListener("click", function() {
        let korpa = JSON.parse(localStorage.getItem("korpa")) || [];
        if (korpa.length === 0) {
            alert("Korpa je prazna. Dodajte proizvode pre nego što poručite.");
            return;
        }

        orderCount++;
        let orderDiv = document.createElement("div");
        orderDiv.className= "card-korpa";
        orderDiv.classList.add("order-item");

        if(language == 'serbian'){
            orderDiv.innerHTML = `
            <hr>
            <p>Porudžbina #${orderCount}</p>
            <hr>
        `;
        }else{
            orderDiv.innerHTML = `
            <hr>
            <p>Order #${orderCount}</p>
            <hr>
        `;
        }

       

        korpa.forEach((item) => {
            let itemDiv = document.createElement("div");
            itemDiv.textContent = `${item.naziv} - ${item.porcija} x ${item.kolicina}`;
            orderDiv.appendChild(itemDiv);
        });

        let oldOrdersHTML = localStorage.getItem("oldOrdersHTML") || "";
        oldOrdersHTML += orderDiv.outerHTML;
        localStorage.setItem("oldOrdersHTML", oldOrdersHTML);

        korpa = [];
        localStorage.setItem("korpa", JSON.stringify(korpa));
        localStorage.setItem("orderCount", orderCount);

        updateOrders();
        alert("Porudžbina uspešno kreirana!");
    });

    document.getElementById("order-buttonEN").addEventListener("click", function() {
        let korpa = JSON.parse(localStorage.getItem("korpa")) || [];
        if (korpa.length === 0) {
            alert("Korpa je prazna. Dodajte proizvode pre nego što poručite.");
            return;
        }

        orderCount++;
        let orderDiv = document.createElement("div");
        orderDiv.className= "card-korpa";
        orderDiv.classList.add("order-item");

        if(language == 'serbian'){
            orderDiv.innerHTML = `
            <hr>
            <p>Porudžbina #${orderCount}</p>
            <hr>
        `;
        }else{
            orderDiv.innerHTML = `
            <hr>
            <p>Order #${orderCount}</p>
            <hr>
        `;
        }

       

        korpa.forEach((item) => {
            let itemDiv = document.createElement("div");
            itemDiv.textContent = `${item.naziv} - ${item.porcija} x ${item.kolicina}`;
            orderDiv.appendChild(itemDiv);
        });

        let oldOrdersHTML = localStorage.getItem("oldOrdersHTML") || "";
        oldOrdersHTML += orderDiv.outerHTML;
        localStorage.setItem("oldOrdersHTML", oldOrdersHTML);

        korpa = [];
        localStorage.setItem("korpa", JSON.stringify(korpa));
        localStorage.setItem("orderCount", orderCount);

        updateOrders();
        alert("Porudžbina uspešno kreirana!");
    });
});
