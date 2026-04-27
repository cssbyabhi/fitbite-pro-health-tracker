document.addEventListener('DOMContentLoaded', () => {
    const links = {
        'dashboard': 'dashboard.html',
        'restaurant': 'meal-tracker.html',
        'lunch_dining': 'meal-tracker.html',
        'fitness_center': 'workout-tracker.html',
        'monitoring': 'analytics.html',
        'settings': 'profile.html',
        'home': 'dashboard.html',
        'smart_toy': 'chatbot.html',
        'person': 'profile.html',
        'water_drop': 'water-tracker.html'
    };

    document.querySelectorAll('.cursor-pointer, a, button').forEach(el => {
        const iconEl = el.querySelector('.material-symbols-outlined');
        if (iconEl) {
            const icon = iconEl.textContent.trim();
            if (links[icon]) {
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.location.href = links[icon];
                });
            }
        }
    });

    document.querySelectorAll('button').forEach(btn => {
        const text = btn.textContent.trim().toLowerCase();
        if (text === 'get started' || text.includes('log in') || text.includes('sign in') || text.includes('signup') || text.includes('create account') || text.includes('login')) {
            if (!btn.hasAttribute('onclick')) {
                btn.addEventListener('click', () => window.location.href = 'dashboard.html');
            }
        }
        if (text.includes('add 250ml') || text.includes('water')) {
            btn.addEventListener('click', () => window.location.href = 'water-tracker.html');
        }
        if (text.includes('meal or workout')) {
             btn.addEventListener('click', () => window.location.href = 'meal-tracker.html');
        }
        if (text.includes('calculate bmi')) {
             btn.addEventListener('click', () => window.location.href = 'bmi-calculator.html');
        }
    });
});
