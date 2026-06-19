/* =================================================================
   廖泰扬个人简历网站 v2 — main.js
   4 模块 IIFE:navbar / hero-slice / timeline / lightbox
   ================================================================= */
(function () {
    'use strict';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    /* =================================================================
       模块 1:Navbar
       ================================================================= */
    const Navbar = (() => {
        const navbar = document.getElementById('navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        const navToggle = document.getElementById('navToggle');
        const navLinksContainer = document.querySelector('.nav-links');
        const sections = document.querySelectorAll('main, section, header.hero, footer');

        if (!navbar) return { destroy() {} };

        let lastY = 0;
        let ticking = false;

        function update() {
            const y = window.scrollY;
            if (y > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');

            // 高亮当前 section
            let current = '';
            sections.forEach(sec => {
                const top = sec.getBoundingClientRect().top;
                if (top <= 120) current = sec.id;
            });
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + current);
            });

            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        update();

        // 汉堡
        if (navToggle && navLinksContainer) {
            navToggle.addEventListener('click', () => {
                const open = navLinksContainer.classList.toggle('open');
                navToggle.classList.toggle('open', open);
                navToggle.setAttribute('aria-expanded', String(open));
            });

            // 点链接关闭
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navLinksContainer.classList.remove('open');
                    navToggle.classList.remove('open');
                    navToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }

        return { destroy() {} };
    })();


    /* =================================================================
       模块 2:Hero 轮播 — 1.5s 自动切换 + 底部缩略图导航
       ================================================================= */
    const HeroSlice = (() => {
        const stage = document.getElementById('heroStage');
        const thumbnailsContainer = document.getElementById('heroThumbnails');
        if (!stage) return { destroy() {} };

        const PHOTOS = [
            'images/opt/hero/25年电子设计大赛合照.webp',
            'images/opt/hero/嘉立创参观合照.webp',
            'images/opt/hero/敬老院大合照.webp',
            'images/opt/hero/校园马拉松合照.webp',
            'images/opt/hero/桂林电赛合照.webp',
            'images/opt/hero/电信公司公益下乡活动合照.webp',
            'images/opt/hero/篮球赛合照图.webp',
            'images/opt/hero/蓝桥杯国赛合照.webp',
        ];

        const INTERVAL   = 1500;   // 1.5s 自动切换
        const FADE_MS    = 400;    // 过渡 0.4s

        let currentIndex = 0;
        let timer = null;
        let isTransitioning = false;

        // 预加载所有图
        PHOTOS.forEach(src => {
            const img = new Image();
            img.src = src;
        });

        function createPhotoEl(src) {
            const el = document.createElement('div');
            el.className = 'hero-photo';
            el.style.backgroundImage = `url(${src})`;
            return el;
        }

        /* ---------- 缩略图 ---------- */
        function buildThumbnails() {
            if (!thumbnailsContainer) return;
            PHOTOS.forEach((src, i) => {
                const thumb = document.createElement('div');
                thumb.className = 'hero-thumb' + (i === 0 ? ' active' : '');
                const img = document.createElement('img');
                img.src = src;
                img.alt = '';
                img.loading = 'lazy';
                thumb.appendChild(img);
                thumb.addEventListener('click', () => goTo(i, true));
                thumbnailsContainer.appendChild(thumb);
            });
        }

        function updateThumbnails(index) {
            if (!thumbnailsContainer) return;
            const thumbs = thumbnailsContainer.children;
            for (let i = 0; i < thumbs.length; i++) {
                thumbs[i].classList.toggle('active', i === index);
            }
        }

        /* ---------- 切换 ---------- */
        function goTo(nextIndex, userAction = false) {
            if (isTransitioning) return;
            if (nextIndex === currentIndex && !userAction) return;

            isTransitioning = true;
            stopAuto();

            const nextSrc = PHOTOS[nextIndex];
            const currentEl = stage.querySelector('.hero-photo.active');

            // 新图入
            const nextEl = createPhotoEl(nextSrc);
            stage.appendChild(nextEl);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    nextEl.classList.add('active');
                });
            });

            // 旧图出
            if (currentEl) {
                currentEl.classList.remove('active');
                currentEl.classList.add('leaving');
                setTimeout(() => currentEl.remove(), FADE_MS + 100);
            }

            currentIndex = nextIndex;
            updateThumbnails(currentIndex);

            setTimeout(() => {
                isTransitioning = false;
                if (!userAction) startAuto();
            }, FADE_MS);

            if (userAction) startAuto();
        }

        function next() { goTo((currentIndex + 1) % PHOTOS.length); }

        function startAuto() {
            stopAuto();
            timer = setInterval(next, INTERVAL);
        }

        function stopAuto() {
            if (timer) { clearInterval(timer); timer = null; }
        }

        /* ---------- 触摸滑动 ---------- */
        let touchStartX = 0;
        stage.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        stage.addEventListener('touchend', (e) => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) next();
                else goTo((currentIndex - 1 + PHOTOS.length) % PHOTOS.length, true);
            }
        });

        /* ---------- 键盘 ←→ ---------- */
        document.addEventListener('keydown', (e) => {
            if (window.scrollY > 100) return;
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') goTo((currentIndex - 1 + PHOTOS.length) % PHOTOS.length, true);
        });

        /* ---------- 启动 ---------- */
        function init() {
            const first = createPhotoEl(PHOTOS[0]);
            stage.appendChild(first);
            if (reducedMotion) {
                first.classList.add('active');
                first.style.transition = 'none';
            } else {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => first.classList.add('active'));
                });
            }
            buildThumbnails();
            setTimeout(startAuto, reducedMotion ? 100 : INTERVAL);
        }

        init();

        return { destroy() { stopAuto(); } };
    })();


    /* =================================================================
       模块 3:Timeline 滚动激活 + Scroll Reveal
       ================================================================= */
    const Timeline = (() => {
        const items = document.querySelectorAll(
            '.timeline-item, .skill-card, .project-card, .cert-card, .campus-card, .about-card'
        );

        if (!items.length || !('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('visible'));
            return { destroy() {} };
        }

        items.forEach(el => el.classList.add('reveal'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        items.forEach(el => observer.observe(el));

        return { destroy() { observer.disconnect(); } };
    })();


    /* =================================================================
       模块 4:Lightbox
       ================================================================= */
    const Lightbox = (() => {
        const dialog = document.getElementById('lightbox');
        const img = document.getElementById('lightboxImg');
        const caption = document.getElementById('lightboxCaption');
        const closeBtn = document.getElementById('lightboxClose');

        if (!dialog || !img) return { destroy() {} };

        function open(src, text) {
            img.src = src;
            if (caption) caption.textContent = text || '';
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                dialog.setAttribute('open', '');
            }
            document.body.style.overflow = 'hidden';
        }

        function close() {
            if (typeof dialog.close === 'function') dialog.close();
            else dialog.removeAttribute('open');
            document.body.style.overflow = '';
            img.src = '';
        }

        // 事件代理:点 .timeline-body / .campus-card / .cert-card[data-lightbox-src]
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-lightbox-src]');
            if (!trigger) return;
            e.preventDefault();
            const src = trigger.dataset.lightboxSrc;
            const text = trigger.querySelector('h4')?.textContent || trigger.querySelector('h3')?.textContent || '';
            if (src) open(src, text);
        });

        if (closeBtn) closeBtn.addEventListener('click', close);

        // 点击蒙层关闭
        dialog.addEventListener('click', (e) => {
            const rect = dialog.getBoundingClientRect();
            // 只在点图片以外的区域时关闭
            if (e.target === dialog) close();
        });

        // Esc 关闭
        dialog.addEventListener('cancel', (e) => {
            e.preventDefault();
            close();
        });

        return { destroy() {} };
    })();

})();
