function markCurrentNav() {
    const path = location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav_li_projects').forEach((link) => {
        if (link.target === '_blank') return;
        const linkPath = (link.getAttribute('href') || '').replace(/\/$/, '') || '/';
        if (linkPath === path) link.setAttribute('aria-current', 'page');
    });
}

function loadHtmlFragment(url, elementId, afterInsert) {
    const target = document.getElementById(elementId);
    if (!target) return;

    fetch(url)
        .then((response) => {
            if (!response.ok) throw new Error('Fragment unavailable');
            return response.text();
        })
        .then((html) => {
            setHtmlFragment(target, html);
            if (afterInsert) afterInsert();
        })
        .catch(() => {});
}

document.addEventListener('DOMContentLoaded', () => {
    loadHtmlFragment('map-header.html', 'mapHeader', markCurrentNav);
    loadHtmlFragment('journey-info.html', 'journeyInfo');
});
