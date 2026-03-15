// community.js - Forum and SOS Logic

const communityApi = {
    init: function() {
        this.renderForumFeed();
        this.bindEvents();
    },

    bindEvents: function() {
        const voiceBtn = document.getElementById('voice-post-btn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                if (voiceBtn.classList.contains('recording-sim')) return;
                
                // Simulate 3s voice recording
                const originalHtml = voiceBtn.innerHTML;
                voiceBtn.innerHTML = `<i class="ri-mic-fill"></i> <span data-i18n="recording">Recording...</span>`;
                voiceBtn.classList.add('recording-sim');
                
                // Keep translations updated during transition
                i18n.applyTranslations();

                setTimeout(() => {
                    voiceBtn.classList.remove('recording-sim');
                    voiceBtn.innerHTML = `<i class="ri-check-line"></i> <span data-i18n="posted">Posted!</span>`;
                    i18n.applyTranslations();
                    
                    setTimeout(() => {
                        voiceBtn.innerHTML = originalHtml;
                        i18n.applyTranslations();
                        // Add mock post to top
                        this.addMockVoicePost();
                    }, 2000);
                }, 3000);
            });
        }
    },

    renderForumFeed: function() {
        const container = document.getElementById('forum-feed');
        const posts = [
            {
                author: "Ramesh Singh",
                timeKey: "time_2h_ago",
                timeDef: "2h ago",
                contentKey: "post_1",
                contentDef: "Does anyone know what this white powder on my wheat is? Powdery mildew? Any organic sprays?",
                likes: 12,
                comments: 5
            },
            {
                author: "Mandi Board Meerut",
                timeKey: "time_5h_ago",
                timeDef: "5h ago",
                contentKey: "post_2",
                contentDef: "Potato wholesale buying open till 8PM today. Good rates active.",
                likes: 89,
                comments: 12
            },
            {
                author: "Sanjay Kumar",
                timeKey: "time_1d_ago",
                timeDef: "1d ago",
                contentKey: "post_3",
                contentDef: "Used the Kisan Helpline yesterday for fertilizer subsidy query. Found them very helpful.",
                likes: 45,
                comments: 0
            }
        ];

        let html = '';
        posts.forEach(post => {
            html += this.createPostHtml(post);
        });
        container.innerHTML = html;
        i18n.applyTranslations();
    },

    createPostHtml: function(post) {
        return `
            <div class="forum-post">
                <div class="post-header">
                    <div class="avatar">${post.author.charAt(0)}</div>
                    <div class="post-author">${post.author}</div>
                    <div class="post-time" data-i18n="${post.timeKey}">${post.timeDef}</div>
                </div>
                <div class="post-content" data-i18n="${post.contentKey}">${post.contentDef}</div>
                <div class="post-interactions">
                    <button class="interact-btn"><i class="ri-thumb-up-line"></i> ${post.likes}</button>
                    <button class="interact-btn"><i class="ri-chat-3-line"></i> ${post.comments}</button>
                    <button class="interact-btn" style="margin-left: auto;"><i class="ri-share-forward-line"></i></button>
                </div>
            </div>
        `;
    },

    addMockVoicePost: function() {
        const container = document.getElementById('forum-feed');
        const postHtml = this.createPostHtml({
            author: "You",
            timeKey: "time_just_now",
            timeDef: "Just now",
            contentKey: "voice_post_msg",
            contentDef: "🎤 Voice message (0:03)",
            likes: 0,
            comments: 0
        });
        container.insertAdjacentHTML('afterbegin', postHtml);
        i18n.applyTranslations();
    }
};
