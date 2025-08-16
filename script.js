
    const campopesquisa = document.getElementById("campo-pesquisa");
    const receitas = document.querySelectorAll(".receita");

    campopesquisa.addEventListener("input", function() {
        const searchText = campopesquisa.value.toLowerCase();

        receitas.forEach(function(receita) {
            const title = receita.querySelector("h2").textContent.toLowerCase();
            if (title.includes(searchText)) {
                receita.style.display = "block";
            } else {
                receita.style.display = "none";
            }
        });
    });
