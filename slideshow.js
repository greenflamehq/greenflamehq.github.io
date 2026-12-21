// Adds controls and gentle auto-advance to the homepage use cases.
// Without JavaScript the slides remain a plain, swipeable scroll strip.
(() => {
    const root = document.getElementById('usecases');
    const track = root.querySelector('.slides');
    const slides = [...root.querySelectorAll('.slide')];
    const picker = [...root.querySelectorAll('[data-slide]')];
    const play = root.querySelector('.slide-play');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let timer;

    const mark = index => {
        current = index;
        slides.forEach((slide, i) => { slide.inert = i !== index; });
        picker.forEach((button, i) => button.setAttribute('aria-current', String(i === index)));
    };
    const show = index => {
        const next = (index + slides.length) % slides.length;
        const adjacent = Math.abs(next - current) === 1;
        mark(next);
        track.scrollTo({ left: next * track.clientWidth, behavior: adjacent && !reducedMotion.matches ? 'smooth' : 'instant' });
    };
    const stop = () => {
        clearInterval(timer);
        timer = undefined;
        play.textContent = 'play';
        play.setAttribute('aria-label', 'Play slideshow');
    };
    const start = () => {
        clearInterval(timer);
        timer = setInterval(() => {
            if (!document.hidden && !root.matches(':hover') && !root.querySelector(':focus-visible')) show(current + 1);
        }, 7000);
        play.textContent = 'pause';
        play.setAttribute('aria-label', 'Pause slideshow');
    };

    root.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button === play) return timer ? stop() : start();
        stop();
        show(button.dataset.step ? current + Number(button.dataset.step) : Number(button.dataset.slide));
    });
    track.addEventListener('keydown', event => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (!step) return;
        event.preventDefault();
        stop();
        show(current + step);
    });
    // A swipe or a sideways scroll is the visitor taking over.
    track.addEventListener('touchstart', stop, { passive: true });
    track.addEventListener('wheel', event => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop(); }, { passive: true });
    let settled;
    track.addEventListener('scroll', () => {
        clearTimeout(settled);
        settled = setTimeout(() => mark(Math.round(track.scrollLeft / track.clientWidth)), 120);
    }, { passive: true });
    addEventListener('resize', () => track.scrollTo({ left: current * track.clientWidth, behavior: 'instant' }));

    root.classList.add('slideshow-ready');
    root.querySelector('.slide-controls').hidden = false;
    mark(0);
    if (reducedMotion.matches) stop(); else start();
})();
