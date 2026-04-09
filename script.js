  const body = document.body;
        const chain = document.getElementById('chain');
        const lampImg = document.getElementById('lamp-img');
        let isLightOn = false;

        // Interaction Logic
        function toggleLight() {
            isLightOn = !isLightOn;
            
            if (isLightOn) {
                body.classList.add('light-on');
                // Replace with lamp-on.png
                lampImg.src = 'lamp-on.png'; 
                // Fallback for demo
                if(lampImg.src.includes('placeholder')) lampImg.src = 'https://via.placeholder.com/400x500/fdfbd3/333?text=Lamp+ON';
            } else {
                body.classList.remove('light-on');
                // Replace with lamp-off.png
                lampImg.src = 'lamp-off.png';
                // Fallback for demo
                if(lampImg.src.includes('placeholder')) lampImg.src = 'https://via.placeholder.com/400x500/111/eee?text=Lamp+OFF';
            }
        }

        // Rope Draggable Logic
        let startY = 0;
        let isDragging = false;

        chain.addEventListener('mousedown', (e) => {
            startY = e.clientY;
            isDragging = true;
            chain.style.transition = 'none';
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaY = e.clientY - startY;
            if (deltaY > 0 && deltaY < 40) {
                chain.style.transform = `translateY(${deltaY}px)`;
            }
        });

        window.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            const deltaY = e.clientY - startY;
            
            // Trigger toggle if pulled down far enough
            if (deltaY > 20) {
                toggleLight();
            }

            chain.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            chain.style.transform = `translateY(0)`;
        });

        // Simple click fallback
        chain.addEventListener('click', () => {
            if(!isDragging) toggleLight();
        });