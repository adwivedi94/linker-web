// Link sources configuration
const SOURCES = {
    twitter: {
        name: 'X.com',
        color: '#1DA1F2',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
    },
    medium: {
        name: 'Medium',
        color: '#00AB6C',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>`
    },
    youtube: {
        name: 'YouTube',
        color: '#FF0000',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
    },
    linkedin: {
        name: 'LinkedIn',
        color: '#0A66C2',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
    },
    substack: {
        name: 'Substack',
        color: '#FF6719',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>`
    }
};

// Content tags configuration
const TAGS = {
    ai: {
        name: 'Artificial Intelligence',
        shortName: 'AI',
        color: '#8B5CF6'
    },
    strategy: {
        name: 'Strategy',
        shortName: 'Strategy',
        color: '#EC4899'
    },
    entrepreneurship: {
        name: 'Entrepreneurship',
        shortName: 'Startups',
        color: '#F59E0B'
    },
    lifestyle: {
        name: 'Lifestyle',
        shortName: 'Lifestyle',
        color: '#10B981'
    },
    design: {
        name: 'Design',
        shortName: 'Design',
        color: '#06B6D4'
    },
    tech: {
        name: 'Technology',
        shortName: 'Tech',
        color: '#3B82F6'
    },
    other: {
        name: 'Other',
        shortName: 'Other',
        color: '#6B7280'
    }
};

// Mock data - sample links with real URLs and tags
const mockLinks = [
    {
        id: '1',
        source: 'medium',
        title: 'Founder Fuel: Resilience is the Bone, Not the Muscle',
        imageUrl: 'https://miro.medium.com/v2/resize:fit:1200/1*sHhtYhaCe2Uc3IU0IgKwIQ.png',
        linkUrl: 'https://medium.com/@aishwaryadwivedi9994/founder-fuel-resilience-is-the-bone-not-the-muscle-a1720cf168bf',
        tags: ['entrepreneurship', 'strategy'],
        savedAt: Date.now() - 2 * 60 * 60 * 1000 // 2 hours ago
    },
    {
        id: '2',
        source: 'substack',
        title: 'Lenny Kravitz - Don\'t Touch The Art',
        imageUrl: 'https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Flenny-kravitz.jpg',
        linkUrl: 'https://donttouchtheart.substack.com/p/lenny-kravitz',
        tags: ['lifestyle', 'design'],
        savedAt: Date.now() - 45 * 60 * 1000 // 45 mins ago
    },
    {
        id: '3',
        source: 'twitter',
        title: 'Tom Doerr on AI Agents',
        imageUrl: '',
        linkUrl: 'https://x.com/tom_doerr/status/1999532061669917018',
        tags: ['ai'],
        savedAt: Date.now() - 3 * 24 * 60 * 60 * 1000 // 3 days ago
    },
    {
        id: '4',
        source: 'linkedin',
        title: 'More than 40% of Agentic AI Projects Are...',
        imageUrl: '',
        linkUrl: 'https://www.linkedin.com/posts/stephaniehillsphd_more-than-40-of-agentic-ai-projects-are-activity-7406300745060462592-MJlH',
        tags: ['ai', 'strategy'],
        savedAt: Date.now() - 15 * 60 * 1000 // 15 mins ago
    }
];

// Additional titles for generating more content with associated tags
const additionalContent = [
    { title: 'Understanding Modern App Architecture', tags: ['tech'] },
    { title: 'The Rise of AI-Powered Development Tools', tags: ['ai', 'tech'] },
    { title: 'Design Systems That Scale', tags: ['design', 'tech'] },
    { title: 'From Junior to Senior: A Developer\'s Journey', tags: ['entrepreneurship'] },
    { title: 'The Future of Cross-Platform Development', tags: ['tech'] },
    { title: 'Building Accessible Applications', tags: ['design', 'tech'] },
    { title: 'Performance Optimization Techniques', tags: ['tech'] },
    { title: 'State Management Best Practices', tags: ['tech'] },
    { title: 'The Evolution of Frontend Frameworks', tags: ['tech'] },
    { title: 'Microservices vs Monoliths in 2025', tags: ['tech', 'strategy'] },
    { title: 'GraphQL: Is It Still Worth Learning?', tags: ['tech'] },
    { title: 'TypeScript Tips for Better Code', tags: ['tech'] },
    { title: 'Mastering CSS Grid and Flexbox', tags: ['design', 'tech'] },
    { title: 'The Complete Guide to Web Security', tags: ['tech'] },
    { title: 'DevOps for Frontend Developers', tags: ['tech', 'strategy'] }
];

/**
 * Generates additional mock links for infinite scroll
 * @param {number} count - Number of links to generate
 * @param {number} startIndex - Starting index for unique IDs
 * @returns {Array} Array of link objects
 */
function generateMoreLinks(count = 5, startIndex = 0) {
    const sourceKeys = Object.keys(SOURCES);
    return Array.from({ length: count }, (_, i) => {
        const source = sourceKeys[Math.floor(Math.random() * sourceKeys.length)];
        const content = additionalContent[Math.floor(Math.random() * additionalContent.length)];
        const uniqueSeed = `gen-${startIndex + i}-${Date.now()}`;
        // Random time between 1 hour and 7 days ago
        const randomHoursAgo = Math.floor(Math.random() * 168) + 1;

        return {
            id: `gen-${startIndex + i}`,
            source,
            title: content.title,
            tags: content.tags,
            imageUrl: `https://picsum.photos/seed/${uniqueSeed}/400/${280 + Math.floor(Math.random() * 80)}`,
            linkUrl: `https://example.com/article/${startIndex + i}`,
            savedAt: Date.now() - randomHoursAgo * 60 * 60 * 1000
        };
    });
}

/**
 * Formats a timestamp into a human-readable relative time string
 * @param {number} timestamp - Unix timestamp in milliseconds
 * @returns {string} Formatted relative time (e.g., "2 hours ago", "3 days ago")
 */
function formatTimeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diff / (1000 * 60 * 60 * 24 * 7));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
}
