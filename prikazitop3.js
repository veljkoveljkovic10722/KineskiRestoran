document.addEventListener('DOMContentLoaded', function() {
    function prikaziTopTriJela() {
        
        let topTriContainer = document.querySelector("#top-tri-jela-index");
        console.log(topTriContainer)
        topTriContainer.innerHTML = ""; 

        let topThreeHtml = JSON.parse(localStorage.getItem("topThreeHtml")) || [];
        console.log(topThreeHtml)
        topThreeHtml.forEach(html => {
            topTriContainer.innerHTML += html;
        });
    }

    prikaziTopTriJela();
});

document.addEventListener('DOMContentLoaded', function() {
    let dugme = document.getElementById('o-nama');

    dugme.addEventListener('click', function() {
        
        window.location.href = 'o-nama.html';
    });
});