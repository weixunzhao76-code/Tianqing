// ==================== 页面加载和初始化 ====================

document.addEventListener('DOMContentLoaded', function() {
    createStars();
    addCandleInteraction();
    addScrollAnimations();
    playBackgroundMusic();
    addParallaxEffect();
    addMemoryCardAnimations();
});

// ==================== 创建星星背景 ====================

function createStars() {
    const starsContainer = document.querySelector('.stars');
    const numberOfStars = 60;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = 2.5 + Math.random() * 2.5;
        
        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.animationDelay = delay + 's';
        star.style.animationDuration = duration + 's';
        
        starsContainer.appendChild(star);
    }
}

// ==================== 烛火互动 ====================

let candleClickCount = 0;
const maxCandles = 10;

function addCandleInteraction() {
    const candle = document.querySelector('.candle');
    const flameText = document.querySelector('.candle-container p');
    
    candle.addEventListener('click', function() {
        candleClickCount++;
        
        // 烛火闪烁效果
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
        
        // 创建心形粒子
        createHeartParticles(this);
        
        // 显示不同的消息
        updateCandleMessage();
        
        // 播放音效
        playCandleSound();
        
        // 创建彩虹粒子
        createRainbowParticles(this);
    });
}

function createHeartParticles(element) {
    const hearts = ['💙', '✨', '🌟', '💫', '⭐', '🦜'];
    
    for (let i = 0; i < 4; i++) {
        const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
        const particle = document.createElement('div');
        particle.textContent = randomHeart;
        particle.style.position = 'fixed';
        particle.style.pointerEvents = 'none';
        particle.style.fontSize = (20 + Math.random() * 15) + 'px';
        particle.style.left = (element.offsetLeft + element.offsetWidth / 2) + 'px';
        particle.style.top = (element.offsetTop + element.offsetHeight / 2) + 'px';
        particle.style.animation = `floatUp ${2 + Math.random() * 1.5}s ease-out forwards`;
        particle.style.zIndex = '999';
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 3500);
    }
}

function createRainbowParticles(element) {
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.pointerEvents = 'none';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = (element.offsetLeft + element.offsetWidth / 2) + 'px';
        particle.style.top = (element.offsetTop + element.offsetHeight / 2) + 'px';
        particle.style.animation = `rainbowFloat ${2 + Math.random()}s ease-out forwards`;
        particle.style.zIndex = '998';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2500);
    }
}

function updateCandleMessage() {
    const messages = [
        '为天青点亮一盏灯...',
        '天青，我在想你...',
        '你永远在我心中闪闪发光...',
        '希望天青在彩虹桥那边开心...',
        '我会永远记得你...',
        '天青，感谢有你的日子...',
        '蓝色的天青，飞向自由的天空...',
        '每一次点烛火，都是一次思念...',
        '你是最特殊的虎皮精灵...',
        '永远爱你，天青 ❤️'
    ];
    
    const messageElement = document.querySelector('.candle-container p');
    if (candleClickCount <= maxCandles) {
        messageElement.textContent = messages[candleClickCount - 1] || '永远爱你，天青 ❤️';
        messageElement.style.animation = 'fadeInOut 2s ease-in-out';
    }
}

// ==================== 滚动动画 ====================

function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    // 观察所有可以动画的元素
    document.querySelectorAll('.about-card, .memory-card, .words-content, .story-item').forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ==================== 视差效果 ====================

function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.bird-section');
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    });
}

// ==================== 记忆卡片悬停动画 ====================

function addMemoryCardAnimations() {
    const memoryCards = document.querySelectorAll('.memory-card');
    
    memoryCards.forEach((card, index) => {
        card.style.animationDelay = (index * 0.1) + 's';
    });
}

// ==================== 音效系统 ====================

class SimpleAudioContext {
    constructor() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.log('Web Audio API 不可用');
            this.audioContext = null;
        }
    }

    playTone(frequency, duration, volume = 0.3) {
        if (!this.audioContext) return;

        try {
            const now = this.audioContext.currentTime;
            const osc = this.audioContext.createOscillator();
            const gain = this.audioContext.createGain();

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.frequency.value = frequency;
            osc.type = 'sine';

            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

            osc.start(now);
            osc.stop(now + duration);
        } catch (e) {
            console.log('音效播放出错');
        }
    }

    playMelody(notes) {
        let delay = 0;
        notes.forEach(note => {
            setTimeout(() => this.playTone(note.freq, note.duration, note.volume || 0.2), delay * 1000);
            delay += note.duration + 0.1;
        });
    }
}

const audioContext = new SimpleAudioContext();

function playCandleSound() {
    // 播放温暖的音调序列
    const melody = [
        { freq: 262, duration: 0.3 },  // C
        { freq: 330, duration: 0.3 },  // E
        { freq: 392, duration: 0.4 }   // G
    ];
    audioContext.playMelody(melody);
}

function playBackgroundMusic() {
    // 页面加载时播放温暖的背景音乐（可选）
    // 这里不自动播放，以尊重用户的音频偏好
}

// ==================== CSS 动画定义（JavaScript 添加） ====================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: scale(0.8);
        }
        50% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0.8;
            transform: scale(1);
        }
    }

    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-120px) scale(0.3) rotate(360deg);
        }
    }

    @keyframes rainbowFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        50% {
            opacity: 0.7;
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 200 - 100}px, -150px) scale(0.2);
        }
    }
`;
document.head.appendChild(style);

// ==================== 页面卸载时的提示 ====================

window.addEventListener('beforeunload', function(e) {
    // 可选：当离开页面时给予提示
});

// ==================== 监听页面焦点 ====================

document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        // 页面获得焦点时的处理
        console.log('欢迎回来！天青会永远在你心中。');
    }
});

// ==================== 页面花式交互 ====================

// 双击页面时创建漂浮的心形
document.addEventListener('dblclick', function(e) {
    if (e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') {
        createFloatingHeart(e.pageX, e.pageY);
    }
});

function createFloatingHeart(x, y) {
    const hearts = ['💙', '🦜', '✨', '🌟', '💫'];
    const heart = document.createElement('div');
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '35px';
    heart.style.pointerEvents = 'none';
    heart.style.animation = `floatUp 3.5s ease-out forwards`;
    heart.style.zIndex = '999';
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3500);
}

// ==================== 键盘快捷键 ====================

document.addEventListener('keydown', function(e) {
    // 按 C 键可以点亮烛火
    if (e.key.toLowerCase() === 'c') {
        document.querySelector('.candle').click();
    }
    
    // 按 R 键可以回到顶部
    if (e.key.toLowerCase() === 'r') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 按 T 键显示彩蛋信息
    if (e.key.toLowerCase() === 't') {
        alert('🦜 天青永远是我们心中最特殊的虎皮鹦鹉！\n\n爱吃橘子、爱逗小呆、爱摇铃铛的调皮天使。\n\n永远爱你，天青 💙');
    }
});

// ==================== 打印友好的控制台消息 ====================

console.log('%c🦜 天青永远是你心中的虎皮精灵', 'font-size: 20px; color: #42a5f5; font-weight: bold;');
console.log('%c💙 那只爱吃橘子、爱逗小呆、爱摇铃铛的调皮天使', 'font-size: 14px; color: #7e57c2; font-weight: bold;');
console.log('%c快捷键: 按 C 键点亮烛火 | 按 R 键回到顶部 | 按 T 键看彩蛋 | 双击页面创建心形', 'font-size: 12px; color: #999;');
console.log('%c永远不会被遗忘 ✨', 'font-size: 14px; color: #ff6b6b; font-weight: bold;');
