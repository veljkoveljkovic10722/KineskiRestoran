function toggleLanguage(language) {

    localStorage.setItem("language", language);

    if (language === "english") {
        $(".serbian").hide();
        $(".english").show();
    } else {
        $(".english").hide();
        $(".serbian").show();
    }
}

$(document).ready(function(){
    let language = localStorage.getItem("language");
    toggleLanguage(language);
});


document.addEventListener('DOMContentLoaded', (event) => {
    document.querySelectorAll('.card-img-top').forEach(card => {
        card.addEventListener('click', function() {
            const url = this.getAttribute('data-url');
            if (url) {
                window.location.href = url;
            }
        });
    });
});