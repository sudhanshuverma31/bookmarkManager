document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookmark-form');
    const siteNameInput = document.getElementById('site-name');
    const siteUrlInput = document.getElementById('site-url');
    const bookmarksContainer = document.getElementById('bookmarks-container');

    // Load bookmarks from local storage
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

    // Initial render with a default item if empty to match the screenshot look
    if (bookmarks.length === 0) {
        bookmarks.push({
            id: 'default-1',
            name: 'Sharpener',
            url: 'https://sharpener.tech'
        });
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }

    renderBookmarks();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const siteName = siteNameInput.value.trim();
        let siteUrl = siteUrlInput.value.trim();

        if (!siteName || !siteUrl) {
            alert('Please fill in both fields');
            return;
        }

        // Add http:// if not present
        if (!siteUrl.match(/^[a-zA-Z]+:\/\//)) {
            siteUrl = 'http://' + siteUrl;
        }

        const newBookmark = {
            id: Date.now().toString(),
            name: siteName,
            url: siteUrl
        };

        bookmarks.push(newBookmark);
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

        siteNameInput.value = '';
        siteUrlInput.value = '';

        renderBookmarks();
    });

    function renderBookmarks() {
        bookmarksContainer.innerHTML = '';

        bookmarks.forEach(bookmark => {
            const bookmarkEl = document.createElement('div');
            bookmarkEl.className = 'bookmark-item';

            bookmarkEl.innerHTML = `
                <h3>${escapeHTML(bookmark.name)}</h3>
                <a href="${escapeHTML(bookmark.url)}" target="_blank" class="visit-link">Visit</a>
                <button class="btn remove-btn" data-id="${bookmark.id}">Remove</button>
            `;

            bookmarksContainer.appendChild(bookmarkEl);
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                bookmarks = bookmarks.filter(b => b.id !== id);
                localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
                renderBookmarks();
            });
        });
    }

    // Helper to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});
