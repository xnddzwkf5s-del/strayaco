
        // Email protection
        function protectEmail() {
            const emailUser = 'vincent';
            const emailDomain = 'strayaco.com.au';
            const emailFull = emailUser + '@' + emailDomain;
            const encodedEmail = 'vincent&#64;strayaco&#46;com&#46;au';
            
            document.querySelectorAll('#email-link').forEach(el => {
                el.innerHTML = `<a href="mailto:${emailFull}" style="color: #d1d5db;">${encodedEmail}</a>`;
            });
        }
        
        // Animation on scroll
        function animateOnScroll() {
            const elements = document.querySelectorAll('.animate');
            elements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            });
        }
        
        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            protectEmail();
            animateOnScroll();
            window.addEventListener('scroll', animateOnScroll);
        });
    