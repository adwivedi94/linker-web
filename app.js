// ===== DOM Elements =====
const linksGrid = document.getElementById('linksGrid');
const loading = document.getElementById('loading');
const filterBtn = document.getElementById('filterBtn');
const filterDropdown = document.getElementById('filterDropdown');
const themeToggle = document.getElementById('themeToggle');

// Reader Modal Elements
const readerModal = document.getElementById('readerModal');
const readerClose = document.getElementById('readerClose');
const readerExternal = document.getElementById('readerExternal');
const readerSource = document.getElementById('readerSource');
const readerLoading = document.getElementById('readerLoading');
const readerContent = document.getElementById('readerContent');
const readerError = document.getElementById('readerError');
const readerErrorBtn = document.getElementById('readerErrorBtn');
const readerTitle = document.getElementById('readerTitle');
const readerHeaderTitle = document.getElementById('readerHeaderTitle');
const readerByline = document.getElementById('readerByline');
const readerArticle = document.getElementById('readerArticle');

// ===== State =====
let allLinks = [...mockLinks];
let filteredLinks = [...allLinks];
let currentFilter = 'all';
let currentFilterType = 'all';
let isLoading = false;
let hasMoreContent = true;
let loadCount = 0;
let currentLink = null;

// ===== API Configuration =====
const API_BASE = window.location.origin;

// ===== Theme Management =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// ===== Card Creation =====
function createCardElement(link, index) {
    const source = SOURCES[link.source];
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = `${index * 0.05}s`;
    card.dataset.source = link.source;
    card.dataset.id = link.id;

    // Determine if we have a valid image URL
    const hasImage = link.imageUrl && link.imageUrl.trim() !== '';
    const placeholderClass = hasImage ? 'card-image-placeholder hidden' : 'card-image-placeholder';

    // Generate tags HTML
    const tagsHtml = (link.tags || []).map(tagKey => {
        const tag = TAGS[tagKey];
        if (!tag) return '';
        return `<span class="card-tag" style="--tag-color: ${tag.color}">${tag.shortName}</span>`;
    }).join('');

    // Format timestamp
    const timeAgo = link.savedAt ? formatTimeAgo(link.savedAt) : '';

    card.innerHTML = `
        <div class="card-image">
            ${hasImage ? `<img src="${link.imageUrl}" alt="${link.title}" loading="lazy" onload="this.nextElementSibling.classList.add('hidden')" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden')">` : ''}
            <div class="${placeholderClass}">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
            </div>
        </div>
        <div class="card-content">
            <div class="card-meta">
                <span class="card-source source-${link.source}">
                    ${source.icon}
                    ${source.name}
                </span>
                ${timeAgo ? `<span class="card-time">${timeAgo}</span>` : ''}
            </div>
            <h3 class="card-title">${link.title}</h3>
            ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ''}
        </div>
    `;

    // Open article in reader mode on click
    card.addEventListener('click', () => openArticle(link));

    return card;
}

// ===== Reader Mode =====
async function openArticle(link) {
    currentLink = link;
    const source = SOURCES[link.source];

    // Show modal with loading state
    readerSource.textContent = source.name;
    readerHeaderTitle.textContent = link.title;
    readerLoading.classList.add('active');
    readerContent.classList.remove('active');
    readerError.classList.remove('active');
    readerModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    try {
        // Fetch extracted content from backend
        const response = await fetch(`${API_BASE}/api/extract?url=${encodeURIComponent(link.linkUrl)}`);

        if (!response.ok) {
            throw new Error(`Failed to extract: ${response.status}`);
        }

        const article = await response.json();

        if (article.error) {
            throw new Error(article.error);
        }

        // Display content
        readerTitle.textContent = article.title || link.title;
        readerByline.textContent = article.byline || '';
        readerArticle.innerHTML = article.content || '';

        // Show content, hide loading
        readerLoading.classList.remove('active');
        readerContent.classList.add('active');

    } catch (error) {
        console.error('Reader error:', error);
        readerLoading.classList.remove('active');
        readerError.classList.add('active');
    }
}

function closeReader() {
    readerModal.classList.remove('active');
    document.body.style.overflow = '';
    currentLink = null;

    // Reset states after animation
    setTimeout(() => {
        readerLoading.classList.remove('active');
        readerContent.classList.remove('active');
        readerError.classList.remove('active');
        readerTitle.textContent = '';
        readerHeaderTitle.textContent = '';
        readerByline.textContent = '';
        readerArticle.innerHTML = '';
    }, 300);
}

function openOriginal() {
    if (currentLink) {
        window.open(currentLink.linkUrl, '_blank', 'noopener,noreferrer');
    }
}

// ===== Render Functions =====
function renderLinks(links, append = false) {
    if (!append) {
        linksGrid.innerHTML = '';
    }

    const startIndex = linksGrid.children.length;
    links.forEach((link, index) => {
        const card = createCardElement(link, startIndex + index);
        linksGrid.appendChild(card);
    });
}

function applyFilter(filter, filterType) {
    currentFilter = filter;
    currentFilterType = filterType;

    // Update active state in dropdown
    document.querySelectorAll('.filter-option').forEach(option => {
        option.classList.toggle('active', option.dataset.filter === filter);
    });

    // Filter links based on filter type
    if (filter === 'all') {
        filteredLinks = [...allLinks];
    } else if (filterType === 'source') {
        filteredLinks = allLinks.filter(link => link.source === filter);
    } else if (filterType === 'tag') {
        filteredLinks = allLinks.filter(link =>
            link.tags && link.tags.includes(filter)
        );
    }

    // Re-render
    renderLinks(filteredLinks);

    // Close dropdown
    filterDropdown.classList.remove('active');
}

// ===== Infinite Scroll =====
function loadMoreLinks() {
    if (isLoading || !hasMoreContent) return;

    isLoading = true;
    loading.classList.remove('hidden');

    // Simulate network delay
    setTimeout(() => {
        loadCount++;
        const newLinks = generateMoreLinks(8, allLinks.length);
        allLinks.push(...newLinks);

        // Apply current filter to new links
        let filteredNewLinks;
        if (currentFilter === 'all') {
            filteredNewLinks = newLinks;
        } else if (currentFilterType === 'source') {
            filteredNewLinks = newLinks.filter(link => link.source === currentFilter);
        } else if (currentFilterType === 'tag') {
            filteredNewLinks = newLinks.filter(link =>
                link.tags && link.tags.includes(currentFilter)
            );
        } else {
            filteredNewLinks = newLinks;
        }

        if (filteredNewLinks.length > 0) {
            filteredLinks.push(...filteredNewLinks);
            renderLinks(filteredNewLinks, true);
        }

        // Stop after 5 loads for demo
        if (loadCount >= 5) {
            hasMoreContent = false;
        }

        isLoading = false;
        loading.classList.add('hidden');
    }, 600);
}

function handleScroll() {
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.body.offsetHeight - 500;

    if (scrollPosition >= threshold) {
        loadMoreLinks();
    }
}

// ===== Filter Dropdown =====
function toggleFilterDropdown(e) {
    e.stopPropagation();
    filterDropdown.classList.toggle('active');
}

function closeFilterDropdown(e) {
    if (!filterDropdown.contains(e.target) && !filterBtn.contains(e.target)) {
        filterDropdown.classList.remove('active');
    }
}

// ===== Keyboard Navigation =====
function handleKeydown(e) {
    if (e.key === 'Escape') {
        if (readerModal.classList.contains('active')) {
            closeReader();
        }
        if (filterDropdown.classList.contains('active')) {
            filterDropdown.classList.remove('active');
        }
    }
}

// ===== Event Listeners =====
function initEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Filter dropdown
    filterBtn.addEventListener('click', toggleFilterDropdown);
    document.addEventListener('click', closeFilterDropdown);

    // Filter options - now with filter type support
    document.querySelectorAll('.filter-option').forEach(option => {
        option.addEventListener('click', () => {
            const filter = option.dataset.filter;
            const filterType = option.dataset.filterType || 'all';
            applyFilter(filter, filterType);
        });
    });

    // Infinite scroll
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Reader modal controls
    readerClose.addEventListener('click', closeReader);
    readerExternal.addEventListener('click', openOriginal);
    readerErrorBtn.addEventListener('click', openOriginal);

    // Click outside reader content to close (on the modal background)
    readerModal.addEventListener('click', (e) => {
        if (e.target === readerModal) {
            closeReader();
        }
    });

    // Keyboard
    document.addEventListener('keydown', handleKeydown);
}

// ===== Initialize =====
function init() {
    initTheme();
    renderLinks(mockLinks);
    initEventListeners();
    loading.classList.add('hidden');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
