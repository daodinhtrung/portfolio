document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    const snapContainer = document.getElementById('snap-container');
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    const dots = document.querySelectorAll('.dot');

    // 1. BẬT / TẮT GIAO DIỆN NỀN ĐEN - NỀN TRẮNG
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('bx-sun', 'bx-moon');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        
        if (isLight) {
            themeIcon.classList.replace('bx-sun', 'bx-moon');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            themeIcon.classList.replace('bx-moon', 'bx-sun');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // 2. MENU MOBILE
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });

    // 3. TỰ ĐỘNG NHẬN DIỆN TỶ LỆ ẢNH NGANG / DỌC TRONG GALLERY
    document.querySelectorAll('.hobby-photo img').forEach(img => {
        const markOrientation = () => {
            const parent = img.closest('.hobby-photo');
            if (!parent) return;
            if (img.naturalWidth > img.naturalHeight) {
                parent.classList.add('is-landscape');
                parent.classList.remove('is-portrait');
            } else {
                parent.classList.add('is-portrait');
                parent.classList.remove('is-landscape');
            }
        };

        if (img.complete && img.naturalWidth > 0) {
            markOrientation();
        } else {
            img.addEventListener('load', markOrientation);
        }
    });

    // 4. HIỆU ỨNG MỞ RỘNG TOÀN TRANG CHO 4 Ô SỞ THÍCH (FLIP ANIMATION)
    const hobbiesGrid = document.getElementById('hobbies-grid');
    const hobbyCards = document.querySelectorAll('.hobby-card');
    const hobbyHint = document.getElementById('hobby-hint');

    function expandHobbyCard(targetCard) {
        if (targetCard.classList.contains('is-expanded')) return;

        const firstRect = targetCard.getBoundingClientRect();

        hobbiesGrid.classList.add('has-expanded');
        targetCard.classList.add('is-expanded');
        if (hobbyHint) {
            hobbyHint.textContent = 'Nhấn "Quay lại" hoặc phím Esc để xem toàn bộ 4 sở thích';
        }

        const lastRect = targetCard.getBoundingClientRect();
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;
        const scaleX = firstRect.width / lastRect.width;
        const scaleY = firstRect.height / lastRect.height;

        targetCard.style.transformOrigin = 'top left';
        targetCard.style.transition = 'none';
        targetCard.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`;

        requestAnimationFrame(() => {
            targetCard.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
            targetCard.style.transform = 'translate(0, 0) scale(1, 1)';
        });

        targetCard.addEventListener('transitionend', function cleanup(e) {
            if (e.propertyName === 'transform') {
                targetCard.style.transition = '';
                targetCard.style.transform = '';
                targetCard.style.transformOrigin = '';
                targetCard.removeEventListener('transitionend', cleanup);
            }
        });
    }

    function collapseHobbyCards(animate = true) {
        const expandedCard = hobbiesGrid.querySelector('.hobby-card.is-expanded');
        if (!expandedCard) return;

        const gallery = expandedCard.querySelector('.hobby-gallery');
        const leftCol = expandedCard.querySelector('.hobby-left');
        if (gallery) gallery.scrollTop = 0;
        if (leftCol) leftCol.scrollTop = 0;

        if (!animate) {
            hobbiesGrid.classList.remove('has-expanded');
            expandedCard.classList.remove('is-expanded');
            expandedCard.style.transition = '';
            expandedCard.style.transform = '';
            expandedCard.style.transformOrigin = '';
            if (hobbyHint) {
                hobbyHint.textContent = 'Nhấp vào từng thẻ sở thích để mở rộng xem chi tiết';
            }
            return;
        }

        const firstRect = expandedCard.getBoundingClientRect();

        hobbiesGrid.classList.remove('has-expanded');
        expandedCard.classList.remove('is-expanded');
        if (hobbyHint) {
            hobbyHint.textContent = 'Nhấp vào từng thẻ sở thích để mở rộng xem chi tiết';
        }

        const lastRect = expandedCard.getBoundingClientRect();
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;
        const scaleX = firstRect.width / lastRect.width;
        const scaleY = firstRect.height / lastRect.height;

        expandedCard.style.transformOrigin = 'top left';
        expandedCard.style.transition = 'none';
        expandedCard.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`;

        requestAnimationFrame(() => {
            expandedCard.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
            expandedCard.style.transform = 'translate(0, 0) scale(1, 1)';
        });

        expandedCard.addEventListener('transitionend', function cleanup(e) {
            if (e.propertyName === 'transform') {
                expandedCard.style.transition = '';
                expandedCard.style.transform = '';
                expandedCard.style.transformOrigin = '';
                expandedCard.removeEventListener('transitionend', cleanup);
            }
        });
    }

    hobbyCards.forEach(card => {
        card.addEventListener('click', () => {
            expandHobbyCard(card);
        });

        const closeBtn = card.querySelector('.btn-close-hobby');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                collapseHobbyCards(true);
            });
        }
    });

    // 5. CHUYỂN TRANG LIỀN MẠCH KHI CUỘN HẾT KHUNG CV TRÊN DESKTOP
    const cvUnifiedCard = document.querySelector('.cv-unified-card');
    if (cvUnifiedCard && snapContainer) {
        let isAutoSnapping = false;
        cvUnifiedCard.addEventListener('wheel', (e) => {
            if (window.innerWidth <= 768) return;
            const atTop = cvUnifiedCard.scrollTop <= 0;
            const atBottom = cvUnifiedCard.scrollTop + cvUnifiedCard.clientHeight >= cvUnifiedCard.scrollHeight - 2;

            if (e.deltaY > 0 && atBottom && !isAutoSnapping) {
                isAutoSnapping = true;
                document.getElementById('hobbies').scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => { isAutoSnapping = false; }, 700);
            } else if (e.deltaY < 0 && atTop && !isAutoSnapping) {
                isAutoSnapping = true;
                document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => { isAutoSnapping = false; }, 700);
            }
        }, { passive: true });
    }

    // 6. HIỆU ỨNG TRANSITION CHO TỪNG TRANG & ĐỒNG BỘ THANH ĐIỀU HƯỚNG
    function setActiveNav(id) {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        dots.forEach(dot => {
            dot.classList.toggle('active', dot.dataset.target === id);
        });
    }

    const observerOptions = {
        root: snapContainer,
        threshold: [0.05, 0.25, 0.45]
    };

    const pageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const currentId = entry.target.getAttribute('id');

            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                if (window.innerWidth > 768) {
                    if (entry.intersectionRatio >= 0.45) {
                        setActiveNav(currentId);
                    }
                } else {
                    const rect = entry.boundingClientRect;
                    const midScreen = window.innerHeight * 0.45;
                    if (rect.top <= midScreen && rect.bottom >= midScreen) {
                        setActiveNav(currentId);
                    }
                }
            } else {
                entry.target.classList.remove('is-visible');

                if (currentId === 'hobbies') {
                    collapseHobbyCards(false);
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => pageObserver.observe(section));

    if (snapContainer) {
        snapContainer.addEventListener('scroll', () => {
            if (window.innerWidth <= 768) {
                const midScreen = window.innerHeight * 0.45;
                sections.forEach(section => {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= midScreen && rect.bottom >= midScreen) {
                        setActiveNav(section.getAttribute('id'));
                    }
                });
            }
        }, { passive: true });
    }

    // Hỗ trợ nhấn phím Escape để đóng Lightbox hoặc thu gọn thẻ Sở thích
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const lightbox = document.getElementById('lightbox');
            if (lightbox.classList.contains('active')) {
                closeLightbox();
            } else {
                collapseHobbyCards(true);
            }
        }
    });
});

// 7. PHÓNG TO ẢNH (LIGHTBOX)
function openLightbox(photoElement, event) {
    if (event) event.stopPropagation();
    const img = photoElement.querySelector('img');
    const title = photoElement.querySelector('strong').innerText;
    const series = photoElement.querySelector('span').innerText;

    const lightbox = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-caption').innerText = `${title} — ${series}`;
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// 8. SAO CHÉP NHANH ĐỊA CHỈ EMAIL Ở PHẦN LIÊN HỆ
function copyEmail(emailAddress) {
    navigator.clipboard.writeText(emailAddress).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    });
}