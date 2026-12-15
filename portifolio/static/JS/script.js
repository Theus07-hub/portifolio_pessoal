document.addEventListener('DOMContentLoaded', () => {
    // 1. Selecionamos os elementos da página
    const modal = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModal');
    const projectCards = document.querySelectorAll('.project-trigger');

    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalImage = document.getElementById('modalImage');
    const modalVideo = document.getElementById('modalVideo');
    const modalVideoSource = document.getElementById('modalVideoSource');

    // 2. Para cada card de projeto, adicionamos um ouvinte de clique
    projectCards.forEach(card => {
        card.addEventListener('click', (event) => {
            event.preventDefault(); // Evita que o link abra outra página

            // Pegamos os dados dos atributos data-* do card clicado
            const title = card.getAttribute('data-title');
            const desc = card.getAttribute('data-desc');
            const img = card.getAttribute('data-img');
            const video = card.getAttribute('data-video');

            // Injetamos esses dados dentro dos elementos do modal
            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            modalImage.src = img;
            modalVideoSource.src = video;

            modalVideo.load(); // Recarrega o vídeo com a nova fonte

            // Mostramos o modal alterando o display para flex
            modal.style.display = 'flex';
        });
    });

    // 3. Função para fechar o modal
    function closeModal() {
        modal.style.display = 'none';
        modalVideo.pause(); // Pausa o vídeo ao fechar
    }

    // Evento para fechar clicando no botão "X"
    closeModalBtn.addEventListener('click', closeModal);

    // Evento para fechar se clicar no fundo escuro fora do modal
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Evento para fechar apertando a tecla ESC
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});