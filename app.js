// NMM - The Foundation Application JavaScript
// Global state management
const AppState = {
    currentUser: null,
    isAuthenticated: false,
    currentTab: 'spotlight',
    posts: [],
    users: [],
    comments: [],
    loading: false
};

// Dummy data from application_data_json
const DUMMY_DATA = {
    users: [
        {
            id: 1,
            name: "Arjun Sharma",
            avatar: "👨‍💼",
            bio: "Truth seeker, change maker",
            posts: 12,
            applauds: 89,
            joined: "2024-01-15"
        },
        {
            id: 2,
            name: "Priya Singh",
            avatar: "👩‍🎓",
            bio: "Building bridges through words",
            posts: 8,
            applauds: 156,
            joined: "2024-02-20"
        },
        {
            id: 3,
            name: "Rajesh Kumar",
            avatar: "👨‍🏫",
            bio: "Educator, philosopher, dreamer",
            posts: 15,
            applauds: 234,
            joined: "2024-01-10"
        },
        {
            id: 4,
            name: "Anjali Verma",
            avatar: "👩‍💻",
            bio: "Tech for good advocate",
            posts: 6,
            applauds: 67,
            joined: "2024-03-05"
        }
    ],
    posts: [
        {
            id: 1,
            userId: 1,
            type: "thought",
            content: "सच्चाई एक नदी की तरह है - रास्ते में पत्थर आते रहते हैं, लेकिन पानी अपना रास्ता बनाकर आगे बढ़ता रहता है।",
            timestamp: "2024-03-15T10:30:00Z",
            applauds: 23,
            comments: 5,
            userApplauded: false
        },
        {
            id: 2,
            userId: 2,
            type: "poetry",
            content: "बदलाव की शुरुआत\nएक सवाल से होती है,\nएक विचार से होती है,\nएक कदम से होती है।\n\nहम सब मिलकर\nवो बदलाव हैं\nजिसका इंतज़ार\nये दुनिया कर रही है।",
            timestamp: "2024-03-14T15:20:00Z",
            applauds: 45,
            comments: 8,
            userApplauded: false
        },
        {
            id: 3,
            userId: 3,
            type: "insight",
            content: "Education is not about filling buckets; it's about lighting fires. When we question everything, we create space for truth to emerge.",
            timestamp: "2024-03-13T09:15:00Z",
            applauds: 67,
            comments: 12,
            userApplauded: false
        },
        {
            id: 4,
            userId: 4,
            type: "thought",
            content: "Technology should serve humanity, not the other way around. Every line of code we write should make the world a little bit better.",
            timestamp: "2024-03-12T14:45:00Z",
            applauds: 34,
            comments: 7,
            userApplauded: false
        },
        {
            id: 5,
            userId: 1,
            type: "reflection",
            content: "The greatest myths are not the ones we tell ourselves, but the ones we accept without question. Question everything, believe in possibility.",
            timestamp: "2024-03-11T11:30:00Z",
            applauds: 56,
            comments: 9,
            userApplauded: false
        }
    ],
    comments: [
        {
            id: 1,
            postId: 1,
            userId: 2,
            content: "Beautiful metaphor! Truth indeed finds its way.",
            timestamp: "2024-03-15T11:00:00Z"
        },
        {
            id: 2,
            postId: 2,
            userId: 3,
            content: "Your poetry always touches the soul. Keep writing!",
            timestamp: "2024-03-14T16:00:00Z"
        },
        {
            id: 3,
            postId: 3,
            userId: 4,
            content: "This is exactly what our education system needs to understand.",
            timestamp: "2024-03-13T10:30:00Z"
        }
    ]
};

// Utility functions
const Utils = {
    formatDate: (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString();
    },
    
    generateId: () => {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    },
    
    showLoading: () => {
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.classList.add('active');
        AppState.loading = true;
    },
    
    hideLoading: () => {
        const loadingOverlay = document.getElementById('loadingOverlay');
        setTimeout(() => {
            loadingOverlay.classList.remove('active');
            AppState.loading = false;
        }, 800);
    },
    
    smoothScroll: (element) => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

// Navigation system - Fixed version
const Navigation = {
    init: () => {
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const tabId = tab.dataset.tab;
                
                // Handle coming soon tabs - show their respective sections instead of doing nothing
                if (tab.classList.contains('coming-soon')) {
                    // Still allow navigation to show the coming soon content
                    Navigation.switchTab(tabId);
                    return;
                }
                
                Navigation.switchTab(tabId);
            });
        });
    },
    
    switchTab: (tabId) => {
        // Ensure the tab exists
        const targetSection = document.getElementById(tabId);
        if (!targetSection) {
            console.error(`Section with id "${tabId}" not found`);
            return;
        }
        
        // Update active tab in navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`[data-tab="${tabId}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        // Update active section
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        targetSection.classList.add('active');
        
        AppState.currentTab = tabId;
        
        // Load section-specific content
        if (tabId === 'community' && AppState.posts.length === 0) {
            Community.loadPosts();
        } else if (tabId === 'profile') {
            Profile.load();
        }
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        console.log(`Switched to tab: ${tabId}`);
    }
};

// Authentication system
const Auth = {
    init: () => {
        // Auth button clicks
        const authBtn = document.getElementById('authBtn');
        const joinMovementBtn = document.getElementById('joinMovementBtn');
        
        if (authBtn) {
            authBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.openModal();
            });
        }
        
        if (joinMovementBtn) {
            joinMovementBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.openModal();
            });
        }
        
        // Modal events
        const googleAuthBtn = document.getElementById('googleAuthBtn');
        const authForm = document.getElementById('authForm');
        
        if (googleAuthBtn) {
            googleAuthBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.loginWithGoogle();
            });
        }
        
        if (authForm) {
            authForm.addEventListener('submit', Auth.loginWithEmail);
        }
        
        // Check for existing session (mock)
        Auth.checkSession();
    },
    
    openModal: () => {
        const modal = document.getElementById('authModal');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },
    
    closeModal: () => {
        const modal = document.getElementById('authModal');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    },
    
    loginWithGoogle: () => {
        Utils.showLoading();
        
        // Simulate Google auth
        setTimeout(() => {
            Auth.setUser(DUMMY_DATA.users[0]); // Login as first user
            Auth.closeModal();
            Utils.hideLoading();
            Auth.showWelcomeMessage();
        }, 1500);
    },
    
    loginWithEmail: (e) => {
        e.preventDefault();
        Utils.showLoading();
        
        // Simulate email auth
        setTimeout(() => {
            Auth.setUser(DUMMY_DATA.users[1]); // Login as second user
            Auth.closeModal();
            Utils.hideLoading();
            Auth.showWelcomeMessage();
        }, 1200);
    },
    
    setUser: (user) => {
        AppState.currentUser = user;
        AppState.isAuthenticated = true;
        
        // Update UI
        const authBtn = document.getElementById('authBtn');
        authBtn.textContent = user.name;
        authBtn.onclick = (e) => {
            e.preventDefault();
            Navigation.switchTab('profile');
        };
        
        // Enable comment forms
        const commentForm = document.getElementById('commentForm');
        if (commentForm) {
            commentForm.style.display = 'block';
        }
    },
    
    logout: () => {
        AppState.currentUser = null;
        AppState.isAuthenticated = false;
        
        // Reset UI
        const authBtn = document.getElementById('authBtn');
        authBtn.textContent = 'Join the Movement';
        authBtn.onclick = (e) => {
            e.preventDefault();
            Auth.openModal();
        };
        
        // Hide comment forms
        const commentForm = document.getElementById('commentForm');
        if (commentForm) {
            commentForm.style.display = 'none';
        }
        
        // Switch to spotlight if on profile
        if (AppState.currentTab === 'profile') {
            Navigation.switchTab('spotlight');
        }
    },
    
    checkSession: () => {
        // Mock session check - could integrate with localStorage if needed
        // For demo purposes, we'll start unauthenticated
    },
    
    showWelcomeMessage: () => {
        // Create and show a welcome toast
        const toast = document.createElement('div');
        toast.className = 'welcome-toast';
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">🎉</span>
                <span>Welcome to the movement, ${AppState.currentUser.name}!</span>
            </div>
        `;
        
        // Add toast styles
        const style = document.createElement('style');
        style.textContent = `
            .welcome-toast {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 2500;
                background: var(--nmm-glass);
                backdrop-filter: blur(20px);
                border: 1px solid var(--nmm-glass-border);
                border-radius: var(--radius-lg);
                padding: var(--space-16) var(--space-24);
                color: var(--nmm-text-primary);
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
                animation: slideInRight 0.5s ease, fadeOut 0.5s ease 3s forwards;
            }
            
            .toast-content {
                display: flex;
                align-items: center;
                gap: var(--space-12);
                font-weight: 600;
            }
            
            .toast-icon {
                font-size: 1.2rem;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(toast);
        
        // Remove toast after animation
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
            document.head.removeChild(style);
        }, 4000);
    }
};

// Global modal functions for HTML onclick attributes
function openAuthModal() {
    Auth.openModal();
}

function closeAuthModal() {
    Auth.closeModal();
}

// Community system
const Community = {
    init: () => {
        // Load initial data
        AppState.posts = [...DUMMY_DATA.posts];
        AppState.users = [...DUMMY_DATA.users];
        AppState.comments = [...DUMMY_DATA.comments];
        
        // Event listeners
        const createPostBtn = document.getElementById('createPostBtn');
        const postCancel = document.getElementById('postCancel');
        const postPublish = document.getElementById('postPublish');
        
        if (createPostBtn) {
            createPostBtn.addEventListener('click', Community.showPostCreation);
        }
        
        if (postCancel) {
            postCancel.addEventListener('click', Community.hidePostCreation);
        }
        
        if (postPublish) {
            postPublish.addEventListener('click', Community.publishPost);
        }
        
        // Sort buttons
        document.querySelectorAll('.sort-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                Community.sortPosts(btn.dataset.sort);
            });
        });
        
        // Post type selector
        document.querySelectorAll('.post-type-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.post-type-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    },
    
    loadPosts: () => {
        const postsFeed = document.getElementById('postsFeed');
        if (!postsFeed) return;
        
        postsFeed.innerHTML = '';
        
        AppState.posts
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .forEach(post => Community.renderPost(post));
    },
    
    renderPost: (post) => {
        const user = AppState.users.find(u => u.id === post.userId);
        const postsFeed = document.getElementById('postsFeed');
        if (!postsFeed || !user) return;
        
        const postElement = document.createElement('div');
        postElement.className = 'post-item';
        postElement.innerHTML = `
            <div class="post-header">
                <div class="post-avatar">${user.avatar}</div>
                <div class="post-author-info">
                    <h4>${user.name}</h4>
                    <div class="post-meta">
                        <span class="post-type-badge">${post.type}</span>
                        <span>•</span>
                        <span>${Utils.formatDate(post.timestamp)}</span>
                    </div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions-bar">
                <button class="applaud-btn ${post.userApplauded ? 'active' : ''}" data-post-id="${post.id}">
                    <span class="applaud-icon">❤️</span>
                    <span>${post.applauds}</span>
                </button>
                <button class="comment-btn" data-post-id="${post.id}">
                    <span>💬</span>
                    <span>${post.comments}</span>
                </button>
            </div>
        `;
        
        postsFeed.appendChild(postElement);
        
        // Add event listeners
        const applaudBtn = postElement.querySelector('.applaud-btn');
        applaudBtn.addEventListener('click', () => Community.toggleApplaud(post.id));
        
        const commentBtn = postElement.querySelector('.comment-btn');
        commentBtn.addEventListener('click', () => Community.showComments(post.id));
    },
    
    showPostCreation: () => {
        if (!AppState.isAuthenticated) {
            Auth.openModal();
            return;
        }
        
        const postCreation = document.getElementById('postCreation');
        postCreation.style.display = 'block';
        
        // Focus on textarea
        const textarea = postCreation.querySelector('.post-content-input');
        textarea.focus();
        
        // Smooth scroll to form
        Utils.smoothScroll(postCreation);
    },
    
    hidePostCreation: () => {
        const postCreation = document.getElementById('postCreation');
        postCreation.style.display = 'none';
        
        // Clear form
        postCreation.querySelector('.post-content-input').value = '';
        document.querySelectorAll('.post-type-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('.post-type-btn[data-type="thought"]').classList.add('active');
    },
    
    publishPost: () => {
        const content = document.querySelector('.post-content-input').value.trim();
        const activeTypeBtn = document.querySelector('.post-type-btn.active');
        const type = activeTypeBtn ? activeTypeBtn.dataset.type : 'thought';
        
        if (!content) {
            alert('Please write something before publishing!');
            return;
        }
        
        Utils.showLoading();
        
        // Simulate publish delay
        setTimeout(() => {
            const newPost = {
                id: Utils.generateId(),
                userId: AppState.currentUser.id,
                type: type,
                content: content,
                timestamp: new Date().toISOString(),
                applauds: 0,
                comments: 0,
                userApplauded: false
            };
            
            AppState.posts.unshift(newPost);
            
            // Re-render posts
            Community.loadPosts();
            Community.hidePostCreation();
            
            Utils.hideLoading();
            
            // Show success message
            const successToast = document.createElement('div');
            successToast.className = 'welcome-toast';
            successToast.innerHTML = `
                <div class="toast-content">
                    <span class="toast-icon">✨</span>
                    <span>Post published successfully!</span>
                </div>
            `;
            document.body.appendChild(successToast);
            
            setTimeout(() => {
                if (successToast.parentNode) {
                    successToast.parentNode.removeChild(successToast);
                }
            }, 3000);
            
        }, 1200);
    },
    
    toggleApplaud: (postId) => {
        if (!AppState.isAuthenticated) {
            Auth.openModal();
            return;
        }
        
        const post = AppState.posts.find(p => p.id === postId);
        if (!post) return;
        
        post.userApplauded = !post.userApplauded;
        post.applauds += post.userApplauded ? 1 : -1;
        
        // Re-render posts to update the UI
        Community.loadPosts();
    },
    
    showComments: (postId) => {
        // For now, just scroll to the post - full comment system would be Phase 2
        alert('Full comment system coming in Phase 2! For now, join the discussion below the featured video.');
    },
    
    sortPosts: (sortType) => {
        if (sortType === 'trending') {
            AppState.posts.sort((a, b) => b.applauds - a.applauds);
        } else if (sortType === 'latest') {
            AppState.posts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        }
        
        Community.loadPosts();
    }
};

// Profile system
const Profile = {
    load: () => {
        const profileContainer = document.getElementById('profileContainer');
        const loginPrompt = document.getElementById('profileLoginPrompt');
        const profileContent = document.getElementById('profileContent');
        
        if (!profileContainer || !loginPrompt || !profileContent) return;
        
        if (!AppState.isAuthenticated) {
            loginPrompt.style.display = 'block';
            profileContent.style.display = 'none';
        } else {
            loginPrompt.style.display = 'none';
            profileContent.style.display = 'block';
            Profile.renderProfile();
        }
    },
    
    renderProfile: () => {
        const user = AppState.currentUser;
        const userPosts = AppState.posts.filter(p => p.userId === user.id);
        const totalApplauds = userPosts.reduce((sum, post) => sum + post.applauds, 0);
        
        const profileContent = document.getElementById('profileContent');
        profileContent.innerHTML = `
            <div class="profile-header">
                <div class="profile-avatar">${user.avatar}</div>
                <div class="profile-info">
                    <h2>${user.name}</h2>
                    <p class="profile-bio">${user.bio}</p>
                    <div class="profile-stats">
                        <div class="stat-item">
                            <div class="stat-number">${userPosts.length}</div>
                            <div class="stat-label">Posts</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">${totalApplauds}</div>
                            <div class="stat-label">Applauds</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">${Utils.formatDate(user.joined)}</div>
                            <div class="stat-label">Member since</div>
                        </div>
                    </div>
                </div>
                <div class="profile-actions">
                    <button class="btn--secondary" onclick="Profile.editProfile()">Edit Profile</button>
                    <button class="btn--outline" onclick="Auth.logout()">Sign Out</button>
                </div>
            </div>
            
            <div class="profile-activity">
                <h3>Your Recent Activity</h3>
                <div class="activity-feed">
                    ${userPosts.map(post => `
                        <div class="activity-item">
                            <div class="activity-type">${post.type}</div>
                            <div class="activity-content">${post.content.substring(0, 100)}${post.content.length > 100 ? '...' : ''}</div>
                            <div class="activity-meta">
                                <span>${post.applauds} applauds</span>
                                <span>•</span>
                                <span>${Utils.formatDate(post.timestamp)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="profile-settings">
                <h3>Settings</h3>
                <div class="settings-grid">
                    <div class="setting-item">
                        <label class="form-label">Language Preference</label>
                        <select class="form-control">
                            <option value="english">English</option>
                            <option value="hindi">हिन्दी</option>
                            <option value="hinglish">Hinglish</option>
                        </select>
                    </div>
                    <div class="setting-item">
                        <label class="form-label">Theme</label>
                        <select class="form-control">
                            <option value="dark">Dark Mode</option>
                            <option value="light">Light Mode</option>
                        </select>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles for new profile elements
        if (!document.getElementById('profile-styles')) {
            const style = document.createElement('style');
            style.id = 'profile-styles';
            style.textContent = `
                .profile-actions {
                    display: flex;
                    gap: var(--space-12);
                    margin-left: auto;
                }
                
                .profile-activity {
                    background: var(--nmm-glass);
                    backdrop-filter: blur(20px);
                    border: 1px solid var(--nmm-glass-border);
                    border-radius: var(--radius-lg);
                    padding: var(--space-24);
                    margin-bottom: var(--space-24);
                }
                
                .profile-activity h3 {
                    margin-bottom: var(--space-20);
                    color: var(--nmm-text-primary);
                }
                
                .activity-item {
                    padding: var(--space-16);
                    border-bottom: 1px solid var(--nmm-border);
                    margin-bottom: var(--space-16);
                }
                
                .activity-item:last-child {
                    border-bottom: none;
                    margin-bottom: 0;
                }
                
                .activity-type {
                    background: var(--nmm-primary);
                    color: white;
                    padding: 2px 8px;
                    border-radius: var(--radius-sm);
                    font-size: 10px;
                    font-weight: 600;
                    text-transform: uppercase;
                    display: inline-block;
                    margin-bottom: var(--space-8);
                }
                
                .activity-content {
                    color: var(--nmm-text-primary);
                    margin-bottom: var(--space-8);
                    line-height: 1.5;
                }
                
                .activity-meta {
                    font-size: var(--font-size-sm);
                    color: var(--nmm-text-secondary);
                }
                
                .profile-settings {
                    background: var(--nmm-glass);
                    backdrop-filter: blur(20px);
                    border: 1px solid var(--nmm-glass-border);
                    border-radius: var(--radius-lg);
                    padding: var(--space-24);
                }
                
                .profile-settings h3 {
                    margin-bottom: var(--space-20);
                    color: var(--nmm-text-primary);
                }
                
                .settings-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: var(--space-20);
                }
                
                .setting-item .form-label {
                    color: var(--nmm-text-primary);
                }
                
                @media (max-width: 768px) {
                    .profile-actions {
                        flex-direction: column;
                        width: 100%;
                        margin-left: 0;
                        margin-top: var(--space-16);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    },
    
    editProfile: () => {
        alert('Profile editing coming in Phase 2! For now, enjoy exploring the community.');
    }
};

// Global profile function for HTML onclick
window.Profile = Profile;

// Spotlight system
const Spotlight = {
    init: () => {
        // Video player interaction
        const videoThumbnail = document.querySelector('.video-thumbnail');
        if (videoThumbnail) {
            videoThumbnail.addEventListener('click', Spotlight.playVideo);
        }
        
        // Comment form submit
        const commentForm = document.getElementById('commentForm');
        if (commentForm) {
            const submitBtn = commentForm.querySelector('.comment-submit');
            if (submitBtn) {
                submitBtn.addEventListener('click', Spotlight.submitComment);
            }
        }
    },
    
    playVideo: () => {
        // Simulate video play
        alert('🎬 Video player opening... \n\nFull video streaming functionality will be implemented in Phase 2. For now, enjoy the community features!');
    },
    
    submitComment: () => {
        if (!AppState.isAuthenticated) {
            Auth.openModal();
            return;
        }
        
        const commentInput = document.querySelector('.comment-input');
        const content = commentInput.value.trim();
        
        if (!content) {
            alert('Please write a comment first!');
            return;
        }
        
        // Add comment to discussion
        const commentsList = document.querySelector('.comments-list');
        const newComment = document.createElement('div');
        newComment.className = 'comment-item';
        newComment.innerHTML = `
            <div class="comment-avatar">${AppState.currentUser.avatar}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-author">${AppState.currentUser.name}</span>
                    <span class="comment-time">Just now</span>
                </div>
                <p class="comment-text">${content}</p>
            </div>
        `;
        
        commentsList.insertBefore(newComment, commentsList.firstChild);
        commentInput.value = '';
        
        // Show success animation
        newComment.style.opacity = '0';
        newComment.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            newComment.style.transition = 'all 0.5s ease';
            newComment.style.opacity = '1';
            newComment.style.transform = 'translateY(0)';
        }, 100);
    }
};

// Mobile responsiveness
const Mobile = {
    init: () => {
        // Create mobile navigation toggle
        if (window.innerWidth <= 768) {
            Mobile.createMobileNav();
        }
        
        // Listen for resize events
        window.addEventListener('resize', Mobile.handleResize);
    },
    
    createMobileNav: () => {
        const navContainer = document.querySelector('.nav-container');
        if (!navContainer || document.querySelector('.mobile-menu-btn')) return;
        
        // Create mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '☰';
        mobileMenuBtn.addEventListener('click', Mobile.toggleMobileMenu);
        
        // Insert mobile menu button
        navContainer.appendChild(mobileMenuBtn);
        
        // Create mobile nav overlay
        const mobileNavOverlay = document.createElement('div');
        mobileNavOverlay.className = 'mobile-nav-overlay hidden';
        mobileNavOverlay.innerHTML = `
            <div class="mobile-nav-content">
                <button class="mobile-nav-close">×</button>
                <div class="mobile-nav-tabs">
                    <button class="mobile-nav-tab active" data-tab="spotlight">
                        <span class="nav-icon">🎬</span>
                        <span class="nav-label">Spotlight</span>
                    </button>
                    <button class="mobile-nav-tab" data-tab="community">
                        <span class="nav-icon">💭</span>
                        <span class="nav-label">Community</span>
                    </button>
                    <button class="mobile-nav-tab coming-soon" data-tab="spark">
                        <span class="nav-icon">⚡</span>
                        <span class="nav-label">Spark</span>
                        <span class="coming-soon-badge">Soon</span>
                    </button>
                    <button class="mobile-nav-tab coming-soon" data-tab="foundation">
                        <span class="nav-icon">🏛️</span>
                        <span class="nav-label">Foundation</span>
                        <span class="coming-soon-badge">Soon</span>
                    </button>
                    <button class="mobile-nav-tab" data-tab="profile">
                        <span class="nav-icon">👤</span>
                        <span class="nav-label">Profile</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(mobileNavOverlay);
        
        // Add mobile nav styles
        const mobileStyles = document.createElement('style');
        mobileStyles.textContent = `
            @media (max-width: 768px) {
                .nav-tabs { display: none; }
                
                .mobile-menu-btn {
                    display: block;
                    background: transparent;
                    color: var(--nmm-text-primary);
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: var(--space-8);
                }
                
                .mobile-nav-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 2000;
                    background: rgba(0, 0, 0, 0.9);
                    backdrop-filter: blur(10px);
                }
                
                .mobile-nav-overlay.hidden {
                    display: none;
                }
                
                .mobile-nav-content {
                    background: var(--nmm-glass);
                    backdrop-filter: blur(20px);
                    border: 1px solid var(--nmm-glass-border);
                    border-radius: var(--radius-lg);
                    margin: var(--space-20);
                    padding: var(--space-24);
                    position: relative;
                }
                
                .mobile-nav-close {
                    position: absolute;
                    top: var(--space-16);
                    right: var(--space-16);
                    background: transparent;
                    border: none;
                    color: var(--nmm-text-primary);
                    font-size: 1.5rem;
                    cursor: pointer;
                }
                
                .mobile-nav-tabs {
                    display: flex;
                    flex-direction: column;
                    gap: var(--space-12);
                    margin-top: var(--space-32);
                }
                
                .mobile-nav-tab {
                    display: flex;
                    align-items: center;
                    gap: var(--space-16);
                    padding: var(--space-16);
                    background: transparent;
                    border: 1px solid var(--nmm-border);
                    border-radius: var(--radius-base);
                    color: var(--nmm-text-secondary);
                    font-size: var(--font-size-lg);
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .mobile-nav-tab:hover,
                .mobile-nav-tab.active {
                    background: var(--nmm-glass);
                    color: var(--nmm-primary);
                    border-color: var(--nmm-primary);
                }
                
                .mobile-nav-tab.coming-soon {
                    opacity: 0.5;
                }
                
                .mobile-nav-tab .nav-icon {
                    font-size: 1.2rem;
                }
            }
            
            @media (min-width: 769px) {
                .mobile-menu-btn {
                    display: none;
                }
            }
        `;
        document.head.appendChild(mobileStyles);
        
        // Add event listeners to mobile nav tabs
        const mobileNavTabs = mobileNavOverlay.querySelectorAll('.mobile-nav-tab');
        mobileNavTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabId = tab.dataset.tab;
                
                Navigation.switchTab(tabId);
                Mobile.closeMobileMenu();
                
                // Update active mobile tab
                mobileNavTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            });
        });
        
        // Close button
        const closeBtn = mobileNavOverlay.querySelector('.mobile-nav-close');
        closeBtn.addEventListener('click', Mobile.closeMobileMenu);
    },
    
    toggleMobileMenu: () => {
        const overlay = document.querySelector('.mobile-nav-overlay');
        overlay.classList.toggle('hidden');
        document.body.style.overflow = overlay.classList.contains('hidden') ? 'auto' : 'hidden';
    },
    
    closeMobileMenu: () => {
        const overlay = document.querySelector('.mobile-nav-overlay');
        overlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
    },
    
    handleResize: () => {
        if (window.innerWidth > 768) {
            Mobile.closeMobileMenu();
        } else if (!document.querySelector('.mobile-menu-btn')) {
            Mobile.createMobileNav();
        }
    }
};

// Application initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎬 NMM - The Foundation App Initializing...');
    
    // Show loading animation
    Utils.showLoading();
    
    // Initialize all modules
    setTimeout(() => {
        Navigation.init();
        Auth.init();
        Community.init();
        Spotlight.init();
        Mobile.init();
        
        // Load initial community posts
        Community.loadPosts();
        
        Utils.hideLoading();
        
        console.log('✨ NMM App Ready! Welcome to the world of Thinkers and Builders.');
    }, 1000);
    
    // Add some interactive polish
    document.addEventListener('click', (e) => {
        // Add ripple effect to buttons
        if (e.target.matches('button') || e.target.matches('.btn')) {
            const ripple = document.createElement('span');
            const rect = e.target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                pointer-events: none;
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
            `;
            
            if (!document.getElementById('ripple-styles')) {
                const rippleStyle = document.createElement('style');
                rippleStyle.id = 'ripple-styles';
                rippleStyle.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(rippleStyle);
            }
            
            e.target.style.position = 'relative';
            e.target.style.overflow = 'hidden';
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
    
    // Smooth scroll behavior for all internal links
    document.addEventListener('click', (e) => {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                Utils.smoothScroll(target);
            }
        }
    });
    
    // Add parallax effect to hero section
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroCard = document.querySelector('.hero-card');
            if (heroCard) {
                const translateY = scrolled * 0.1;
                heroCard.style.transform = `perspective(1000px) rotateX(5deg) rotateY(-5deg) translateY(${translateY}px)`;
            }
        });
    }
});