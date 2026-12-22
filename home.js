// Nobody can install a Windows app on a phone, so offer to send the link to a PC instead.
(() => {
    const phone = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (!phone) return;
    for (const element of document.querySelectorAll('.for-phone, [data-send]')) element.hidden = false;
    for (const element of document.querySelectorAll('.for-pc, .hero-get .get:not([data-send]), .get-bar:not([data-send]), .get-nav')) element.hidden = true;
    const url = 'https://getgreenflame.com/';
    for (const button of document.querySelectorAll('[data-send]')) {
        button.addEventListener('click', async () => {
            const label = button.firstElementChild;
            try {
                if (navigator.share) return await navigator.share({ title: 'greenflame for Windows', url });
                await navigator.clipboard.writeText(url);
                label.textContent = 'link copied';
            } catch (error) {
                if (error.name !== 'AbortError') label.textContent = 'getgreenflame.com';
            }
        });
    }
})();
