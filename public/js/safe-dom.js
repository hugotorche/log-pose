function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeAssetUrl(url) {
    if (typeof url !== 'string') return '';
    if (!url.startsWith('/assets/') || url.includes('..') || url.includes('\\')) return '';
    return url;
}

function setHtmlFragment(element, html) {
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    element.replaceChildren(...parsed.body.childNodes);
}
