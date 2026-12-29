// Progressive enhancement for the homepage:
// 1) Offer to share the link on phones instead of downloading a Windows .exe.
// 2) Add prev/next buttons and arrow-key navigation to the CSS-only hero slideshow.
(() => {
    const phone = /Android|iPhone|iPad|iPod/.test(navigator.userAgent)
        || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (phone) {
        for (const element of document.querySelectorAll('.for-phone, [data-send]')) element.hidden = false;
        for (const element of document.querySelectorAll('.for-pc, .hero-actions .btn:not([data-send]), .closing-actions .btn:not([data-send])')) element.hidden = true;
        const url = 'https://getgreenflame.com/';
        for (const button of document.querySelectorAll('[data-send]')) {
            button.addEventListener('click', async () => {
                const label = button.querySelector('span');
                try {
                    if (navigator.share) return await navigator.share({ title: 'greenflame for Windows', url });
                    await navigator.clipboard.writeText(url);
                    if (label) label.textContent = 'link copied';
                } catch (error) {
                    if (error.name !== 'AbortError' && label) label.textContent = 'getgreenflame.com';
                }
            });
        }
    }

    const slideshow = document.querySelector('.slideshow');
    if (!slideshow) return;
    const radios = [...slideshow.querySelectorAll('input[type="radio"][name="use"]')];
    const prev = slideshow.querySelector('[data-slide-prev]');
    const next = slideshow.querySelector('[data-slide-next]');
    if (radios.length < 2 || !prev || !next) return;

    prev.hidden = false;
    next.hidden = false;

    const step = delta => {
        const current = Math.max(0, radios.findIndex(radio => radio.checked));
        const target = radios[(current + delta + radios.length) % radios.length];
        target.checked = true;
        return target;
    };

    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));

    slideshow.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const inTabs = event.target.closest('.slide-tabs');
        const inNav = event.target.closest('.slide-nav');
        if (!inTabs && !inNav) return;
        event.preventDefault();
        const target = step(event.key === 'ArrowRight' ? 1 : -1);
        if (inTabs) {
            const label = slideshow.querySelector(`label[for="${target.id}"]`);
            if (label) label.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    });
})();
