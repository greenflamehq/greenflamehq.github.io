// The hero headline behaves like a greenflame capture: hover an edge to see it thicken, drag it to resize,
// or drag inside to move it. Sizes and rules follow the app's selection_handles and toolbar_placement code.
(() => {
    const stage = document.querySelector('.stage');
    const headline = stage.querySelector('.headline');
    const point = headline.querySelector('.point');
    const frame = stage.querySelector('.selection');
    const [hot, hotCorner] = frame.querySelectorAll('.hot');
    const [labelW, labelH, labelC] = frame.querySelectorAll('.size');
    const tools = [...stage.querySelectorAll('.tool')];
    const cursors = { n: 'ns', s: 'ns', e: 'ew', w: 'ew', ne: 'nesw', sw: 'nesw', nw: 'nwse', se: 'nwse' };
    const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
    let sel, unit, limits, drag;

    const bright = document.createElement('div');
    bright.className = 'headline bright';
    bright.setAttribute('aria-hidden', 'true');
    bright.innerHTML = headline.innerHTML;
    headline.after(bright);
    stage.classList.add('live');

    // Slots the app would use for its toolbar, ring by ring: below, right, above, then left.
    function slots(count) {
        const size = 36 * unit, gap = 9 * unit, step = size + gap, found = [];
        const span = (from, to, low, high) => {
            const start = Math.max(from, low), end = Math.min(to, high) + 1;
            return Array.from({ length: Math.max(0, Math.floor((end - start - size) / step) + 1) }, (_, i) => start + i * step);
        };
        const centered = (list, n) => list.slice(Math.floor((list.length - n) / 2)).slice(0, n);
        for (let ring = 0; found.length < count && ring < 12; ring++) {
            const box = { l: sel.l - ring * step, t: sel.t - ring * step, r: sel.r + ring * step, b: sel.b + ring * step };
            // The download button is off limits, as the space between monitors is in the app.
            const low = box.b + step > limits.getT ? limits.getR + gap : limits.screenL;
            const columns = span(box.l, box.r, limits.screenL, limits.screenR), below = span(box.l, box.r, low, limits.screenR);
            const rows = x => span(box.t, box.b, 0, x < limits.getR ? limits.getT : limits.screenB);
            const add = (list, fits, reverse, place) => {
                if (!fits) return;
                const use = centered(list, Math.min(list.length, count - found.length));
                found.push(...(reverse ? use.reverse() : use).map(place));
            };
            add(below, box.b + step <= limits.screenB + .5, false, x => [x, box.b + gap]);
            add(rows(box.r + gap), box.r + step <= limits.screenR + .5, true, y => [box.r + gap, y]);
            add(columns, box.t - step >= -.5, true, x => [x, box.t - step]);
            add(rows(box.l - step), box.l - step >= limits.screenL - .5, false, y => [box.l - step, y]);
        }
        return found;
    }
    function draw() {
        const width = sel.r - sel.l, height = sel.b - sel.t;
        Object.assign(frame.style, { left: `${sel.l}px`, top: `${sel.t}px`, width: `${width}px`, height: `${height}px` });
        bright.style.clipPath = `inset(${sel.t}px ${stage.clientWidth - sel.r}px ${stage.clientHeight - sel.b}px ${sel.l}px)`;
        labelW.textContent = Math.round(width);
        labelH.textContent = Math.round(height);
        labelC.textContent = `${labelW.textContent} x ${labelH.textContent}`;
        if (drag) return;
        const places = slots(16);
        for (const tool of tools) {
            const [x, y] = places[Number(tool.style.getPropertyValue('--n'))] ?? [];
            tool.style.visibility = x === undefined ? 'hidden' : '';
            if (x !== undefined) Object.assign(tool.style, { left: `${x}px`, top: `${y}px` });
        }
    }
    function reset() {
        drag = undefined;
        stage.classList.remove('adjusting');
        unit = tools[0].getBoundingClientRect().width / 36;
        const outer = stage.getBoundingClientRect(), box = point.getBoundingClientRect(), hero = stage.parentElement.getBoundingClientRect(), get = stage.parentElement.querySelector('.hero-get').getBoundingClientRect(), button = stage.parentElement.querySelector('.hero-get .get').getBoundingClientRect();
        const margin = matchMedia('(max-width: 600px)').matches ? box.left - outer.left : 10 * unit;
        sel = { l: box.left - outer.left - margin, t: box.top - outer.top - margin, r: box.right - outer.left + margin, b: box.bottom - outer.top + margin };
        limits = {
            l: Math.max(hero.left - outer.left + 6, -24 * unit), t: 8 * unit, r: sel.r, b: sel.b,
            getT: get.top - outer.top, getR: button.right - outer.left,
            screenL: hero.left - outer.left, screenR: hero.right - outer.left, screenB: sel.b + 46 * unit,
            w: 230 * unit, h: 150 * unit,
        };
        draw();
    }
    function zoneAt(x, y) {
        const band = Math.max(6, 5 * unit), corner = 16 * unit;
        if (x < sel.l - band || x > sel.r + band || y < sel.t - band || y > sel.b + band) return '';
        const near = { n: Math.abs(y - sel.t) <= band, s: Math.abs(y - sel.b) <= band, w: Math.abs(x - sel.l) <= band, e: Math.abs(x - sel.r) <= band };
        if (!near.n && !near.s && !near.w && !near.e) return 'move';
        const row = y < sel.t + corner ? 'n' : y >= sel.b - corner ? 's' : '', column = x < sel.l + corner ? 'w' : x >= sel.r - corner ? 'e' : '';
        if (row && column) return row + column;
        return near.n ? 'n' : near.s ? 's' : near.w ? 'w' : 'e';
    }
    function highlight(zone) {
        const u = n => `${n * unit}px`, resize = zone && zone !== 'move';
        stage.style.cursor = resize ? `${cursors[zone]}-resize` : zone ? 'move' : '';
        const bar = (element, side, corner) => {
            const across = side === 'n' || side === 's', style = { display: 'block', left: '', right: '', top: '', bottom: '', width: '', height: '' };
            style[{ n: 'top', s: 'bottom', w: 'left', e: 'right' }[side]] = u(-4);
            style[across ? 'height' : 'width'] = u(6);
            const [start, end] = across ? ['left', 'right'] : ['top', 'bottom'];
            if (!corner) { style[start] = style[end] = u(16); }
            else { style[corner === 'n' || corner === 'w' ? start : end] = u(-4); style[corner === 'n' || corner === 'w' ? end : start] = 'auto'; style[across ? 'width' : 'height'] = u(20); }
            for (const key of ['left', 'right', 'top', 'bottom']) style[key] ||= 'auto';
            Object.assign(element.style, style);
        };
        hot.style.display = hotCorner.style.display = 'none';
        if (!resize) return;
        bar(hot, zone[0], zone[1]);
        if (zone[1]) bar(hotCorner, zone[1], zone[0]);
    }
    const locate = event => { const box = stage.getBoundingClientRect(); return [event.clientX - box.left, event.clientY - box.top]; };

    stage.addEventListener('pointerdown', event => {
        if (event.pointerType === 'touch' || event.button !== 0) return;
        const [x, y] = locate(event), zone = zoneAt(x, y);
        if (!zone) return;
        event.preventDefault();
        stage.setPointerCapture(event.pointerId);
        drag = { zone, x, y, from: { ...sel } };
        highlight(zone);
    });
    stage.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const [x, y] = locate(event);
        if (!drag) return highlight(zoneAt(x, y));
        const { zone, from } = drag, dx = x - drag.x, dy = y - drag.y;
        if (!stage.classList.contains('adjusting') && Math.hypot(dx, dy) < 2) return;
        stage.classList.add('adjusting');
        sel = { ...from };
        if (zone === 'move') {
            const mx = clamp(dx, limits.l - from.l, limits.r - from.r), my = clamp(dy, limits.t - from.t, limits.b - from.b);
            sel = { l: from.l + mx, r: from.r + mx, t: from.t + my, b: from.b + my };
        }
        else {
            if (zone.includes('w')) sel.l = clamp(from.l + dx, limits.l, from.r - limits.w);
            if (zone.includes('e')) sel.r = clamp(from.r + dx, from.l + limits.w, limits.r);
            if (zone.includes('n')) sel.t = clamp(from.t + dy, limits.t, from.b - limits.h);
            if (zone.includes('s')) sel.b = clamp(from.b + dy, from.t + limits.h, limits.b);
        }
        for (const label of [labelW, labelH]) label.classList.add('shown');
        labelC.classList.toggle('shown', zone !== 'move');
        draw();
    });
    const release = event => {
        if (!drag) return;
        drag = undefined;
        stage.classList.remove('adjusting');
        draw();
        highlight(event.type === 'pointerup' ? zoneAt(...locate(event)) : '');
    };
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);
    stage.addEventListener('pointerleave', () => { if (!drag) highlight(''); });

    let width = innerWidth, height = innerHeight;
    addEventListener('resize', () => {
        // Phones resize the window as their address bar slides away; only a real change resets the selection.
        if (innerWidth === width && matchMedia('(hover: none)').matches) return;
        if (innerWidth === width && innerHeight === height) return;
        width = innerWidth; height = innerHeight;
        hot.removeAttribute('style'); hotCorner.removeAttribute('style');
        reset();
    });
    reset();
    document.fonts?.ready.then(() => { if (!drag) reset(); });
})();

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
