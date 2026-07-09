document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Contador de Curtidas no Blog
    const likeBtn = document.getElementById("like-page-btn");
    const likeCount = document.getElementById("like-count");
    let count = 0;

    likeBtn.addEventListener("click", () => {
        count++;
        likeCount.textContent = count;
        
        // Efeito visual rápido de clique
        likeBtn.style.transform = "scale(1.1)";
        setTimeout(() => {
            likeBtn.style.transform = "scale(1)";
        }, 100);
    });

    // 2. Simulação de Leitura do Post
    const readMoreButtons = document.querySelectorAll(".read-more-btn");

    readMoreButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            // Pega o título do post correspondente ao botão clicado
            const postTitle = e.target.parentElement.querySelector("h3").textContent;
            
            alert(`Você será redirecionado para a matéria completa: \n"${postTitle}"\n\n(Esta é uma simulação de link!).`);
        });
    });
});