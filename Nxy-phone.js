document.addEventListener('DOMContentLoaded', (event) => {

    // --- Sticky Header Shadow ---
    const header = document.getElementById('header');
    if (header) { // Check if header exists
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        });
    }

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            const headerElement = document.getElementById('header'); // Get header

            if (targetElement && headerElement) {
                const headerHeight = headerElement.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            } else if (targetElement) { // Fallback if no header
                window.scrollTo({
                    top: targetElement.getBoundingClientRect().top + window.scrollY,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Fade-in-on-scroll Intersection Observer ---
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    revealElements.forEach(el => {
        observer.observe(el);
    });

    const slides = document.querySelectorAll('.hero-product-slide');
    const dots = document.querySelectorAll('.hero-slider-dots span');
    const prevBtn = document.querySelector('.hero-prev-btn');
    const nextBtn = document.querySelector('.hero-next-btn');

    if (slides.length > 0 && dots.length > 0 && prevBtn && nextBtn) {

        let currentSlide = 0;
        const totalSlides = slides.length;

        function showSlide(slideIndex) {
            if (slideIndex >= totalSlides) {
                slideIndex = 0; // Go to first slide
            } else if (slideIndex < 0) {
                slideIndex = totalSlides - 1; // Go to last slide
            }

            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            slides[slideIndex].classList.add('active');
            dots[slideIndex].classList.add('active');

            currentSlide = slideIndex;
        }

        nextBtn.addEventListener('click', function () {
            showSlide(currentSlide + 1);
        });

        prevBtn.addEventListener('click', function () {
            showSlide(currentSlide - 1);
        });

        dots.forEach(dot => {
            dot.addEventListener('click', function () {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                showSlide(slideIndex);
            });
        });

        showSlide(0);

    }

    const allPreorderButtons = document.querySelectorAll('.preorder-btn');
    const modal = document.getElementById('preorder-modal');
    const closeModalBtn = document.getElementById('modal-close-btn');
    const preorderForm = document.getElementById('preorder-form');
    const modalFormContent = document.getElementById('modal-form-content');
    const modalSuccessContent = document.getElementById('modal-success-content');
    const modalSubmitBtn = document.getElementById('modal-submit-btn');

    // 2. Sabhi Pre-Order buttons par logic: Modal Kholo
    allPreorderButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            modalFormContent.style.display = 'block';
            modalSuccessContent.style.display = 'none';
            document.getElementById('modal-email-input').value = '';

            if (modal) {
                modal.classList.add('show');
            }
        });
    });

    // 3. Form Submit Logic
    if (preorderForm) {
        preorderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const form = e.target;
            const data = new FormData(form);
            const originalBtnText = modalSubmitBtn.textContent;

            modalSubmitBtn.textContent = 'Submitting...';
            modalSubmitBtn.classList.add('loading');

            fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    modalFormContent.style.display = 'none';
                    modalSuccessContent.style.display = 'block';
                } else {
                    alert('Oops! There was a problem submitting your form. Please try again.');
                }
            }).catch(error => {
                alert('Network error. Please check your connection and try again.');
            }).finally(() => {
                modalSubmitBtn.textContent = originalBtnText;
                modalSubmitBtn.classList.remove('loading');
            });
        });
    }

    // 4. Modal ko 'X' button se band karne ka logic
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function () {
            modal.classList.remove('show');
        });
    }

    // 5. Modal ko background par click karke band karne ka logic
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

});