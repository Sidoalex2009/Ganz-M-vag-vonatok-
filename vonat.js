document.addEventListener('DOMContentLoaded', () => {
    
    const body = document.body;
    body.style.backgroundAttachment = 'fixed';
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
       
        body.style.background = `radial-gradient(circle at ${x}px ${y}px, #a36997 0%, #834E77 40%)`;
    });

    
    const headers = document.querySelectorAll('h1');
    headers.forEach(header => {
        const text = header.innerText;
        header.innerText = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                header.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    });

   
    const listItems = document.querySelectorAll('li');
    listItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'all 0.3s ease';
            item.style.paddingLeft = '35px';
            item.style.color = '#FFD700'; 
    });
        
        item.addEventListener('mouseleave', () => {
            item.style.paddingLeft = '25px';
            item.style.color = '#ffffff';
        });
    });
});