// On page load, sync UI with localStorage
document.addEventListener("DOMContentLoaded", () => {
    updateUI();
});

function logPost(platform) {
    let posts = parseInt(localStorage.getItem('totalPosts')) || 0;
    let streak = parseInt(localStorage.getItem('currentStreak')) || 0;
    const lastDate = localStorage.getItem('lastPostDate');
    const today = new Date().toDateString();

    // Increment total posts regardless of frequency
    posts++;
    localStorage.setItem('totalPosts', posts);

    // Increment streak only if not already posted today
    if (lastDate !== today) {
        streak++;
        localStorage.setItem('currentStreak', streak);
        localStorage.setItem('lastPostDate', today);
        alert("Post confirmed on " + platform + "! Streak updated.");
    } else {
        alert("Post confirmed on " + platform + "! (Streak already maintained today).");
    }
    updateUI();
}

function updateUI() {
    if(document.getElementById('stat-current-streak')) {
        document.getElementById('stat-current-streak').innerText = localStorage.getItem('currentStreak') || 0;
        document.getElementById('stat-total-posts').innerText = localStorage.getItem('totalPosts') || 0;
    }
}