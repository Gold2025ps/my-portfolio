document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // 2. Typing Effect
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = ["Junior Web Developer", "Frontend Developer", "Passionate Coder", "Problem Solver"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if (textArray.length) setTimeout(type, newTextDelay + 250);

    // 3. Scroll Reveal Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // 4. Update Active Nav Link on Scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("text-sky-400");
            link.classList.add("text-slate-300");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("text-sky-400");
                link.classList.remove("text-slate-300");
            }
        });
    });

    // 5. Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            const formMessage = document.getElementById('form-message');
            
            let isValid = true;
            
            const validateField = (field) => {
                const errorElement = document.getElementById(`${field.id}-error`);
                if (field.value.trim() === '') {
                    field.classList.add('border-red-500');
                    field.classList.remove('border-slate-700');
                    if (errorElement) errorElement.classList.remove('hidden');
                    isValid = false;
                } else {
                    field.classList.remove('border-red-500');
                    field.classList.add('border-slate-700');
                    if (errorElement) errorElement.classList.add('hidden');
                }
            };

            const validateEmail = (field) => {
                const errorElement = document.getElementById(`${field.id}-error`);
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (field.value.trim() === '') {
                    field.classList.add('border-red-500');
                    field.classList.remove('border-slate-700');
                    if (errorElement) {
                        errorElement.textContent = 'Please fill this field';
                        errorElement.classList.remove('hidden');
                    }
                    isValid = false;
                } else if (!emailRegex.test(field.value.trim())) {
                    field.classList.add('border-red-500');
                    field.classList.remove('border-slate-700');
                    if (errorElement) {
                        errorElement.textContent = 'Please enter a valid email address';
                        errorElement.classList.remove('hidden');
                    }
                    isValid = false;
                } else {
                    field.classList.remove('border-red-500');
                    field.classList.add('border-slate-700');
                    if (errorElement) errorElement.classList.add('hidden');
                }
            };

            validateField(name);
            validateEmail(email);
            validateField(subject);
            validateField(message);

            if (!isValid) {
                formMessage.classList.add('hidden');
                return;
            }

            const formData = {
                name: name.value,
                email: email.value,
                subject: subject.value,
                message: message.value
            };

            const submitBtn = document.getElementById('submit-btn');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            fetch('contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formMessage.textContent = data.message;
                    formMessage.className = 'text-center py-3 rounded-xl font-medium mt-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
                    formMessage.classList.remove('hidden');
                    contactForm.reset();
                } else {
                    formMessage.textContent = data.message || 'An error occurred.';
                    formMessage.className = 'text-center py-3 rounded-xl font-medium mt-4 bg-red-500/10 text-red-400 border border-red-500/20';
                    formMessage.classList.remove('hidden');
                }
            })
            .catch(error => {
                formMessage.textContent = 'Network error. Please try again later.';
                formMessage.className = 'text-center py-3 rounded-xl font-medium mt-4 bg-red-500/10 text-red-400 border border-red-500/20';
                formMessage.classList.remove('hidden');
            })
            .finally(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);
            });
        });

        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                const errorElement = document.getElementById(`${this.id}-error`);
                if (this.value.trim() !== '') {
                    this.classList.remove('border-red-500');
                    this.classList.add('border-slate-700');
                    if (errorElement) errorElement.classList.add('hidden');
                }
            });
        });
    }

    // 6. Custom Cursor
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    
    if (cursor && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });

        const hoverElements = document.querySelectorAll('a, button, input, textarea, .glass-card, .nav-link, i');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.borderColor = '#38bdf8';
                cursor.style.backgroundColor = 'rgba(56, 189, 248, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.borderColor = '#38bdf8';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }
});
