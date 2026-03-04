document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    
    
    body.style.backgroundColor = '#302b31';
    body.style.backgroundAttachment = 'fixed';

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
                
        body.style.backgroundAttachment = 'fixed';
        body.style.background = `radial-gradient(circle at ${x}px ${y}px, hsl(313, 7%, 25%) 0%, #302b31 80%)`;
    });

    const headers = document.querySelectorAll('h1, h2, h3');
    headers.forEach(header => {
        const text = header.innerText;
        if (text.length > 0) {
            header.innerText = '';
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    header.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 80);
                }
            }
            typeWriter();
        }
    });

    const listItems = document.querySelectorAll('li');
    listItems.forEach(item => {
        item.style.transition = 'all 0.3s ease';
        item.addEventListener('mouseenter', () => {
            item.style.paddingLeft = '35px';
            item.style.color = 'hsla(78, 100%, 51%, 0.58)';
            item.style.fontWeight = 'bold';
        });
        item.addEventListener('mouseleave', () => {
            item.style.paddingLeft = '0px';
            item.style.color = '';
            item.style.fontWeight = 'normal';
        });
    });
});