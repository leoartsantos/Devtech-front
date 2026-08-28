document.addEventListener("DOMContentLoaded", () => {

    const cabecalho = document.getElementById("cabecalho");

    fetch("corpo3.html")
        .then(resposta => resposta.text())
        .then(html => {

            const documento = new DOMParser()
                .parseFromString(html, "text/html");

            const header = documento.querySelector("header");

            cabecalho.innerHTML = header.outerHTML;

        })
        .catch(erro => {
            console.log(erro);
        });

});
