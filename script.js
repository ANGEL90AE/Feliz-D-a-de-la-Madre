let current = 0;
        const pages = document.querySelectorAll('.page');

        function changePage(dir) {
            pages[current].classList.remove('active');
            current = (current + dir + pages.length) % pages.length;
            pages[current].classList.add('active');
        }
        // Lógica para crear corazones infinitos
        function createHeart() {
            const container = document.getElementById('particles-container');
            const heart = document.createElement('div');
            heart.classList.add('mini-heart');
            
            // Caracteres de corazón variados
            const icons = ['❤', '♥', '❣', '💕'];
            heart.innerText = icons[Math.floor(Math.random() * icons.length)];
            
            // Posición y tamaño aleatorio
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            
            // Duración de la animación aleatoria (entre 5 y 10 segundos)
            const duration = Math.random() * 5 + 5;
            heart.style.animationDuration = duration + 's';
            
            // Opacidad aleatoria
            heart.style.opacity = Math.random() * 0.5 + 0.2;

            container.appendChild(heart);

            // Eliminar el corazón cuando termine la animación para no saturar la memoria
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        }

        // Crear un corazón cada 300 milisegundos
        setInterval(createHeart, 300);