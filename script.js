// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // 点击导航链接时关闭移动菜单
    const navLinks = document.querySelectorAll('#mobile-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
});

// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 滚动时显示/隐藏导航栏阴影
let lastScrollTop = 0;
const nav = document.querySelector('nav');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (nav) {
        if (scrollTop > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
    
    lastScrollTop = scrollTop;
}, false);

// 观察器实现滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// 观察所有卡片
document.querySelectorAll('.glass-card, .translation-card, .solution-card, .ecosystem-card, .province-card').forEach(card => {
    observer.observe(card);
});

// 翻译按钮功能
document.querySelectorAll('.translate-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const lang = this.getAttribute('data-lang');
        const langMap = {
//谷歌转百度            'en': '英语 (ENG)',
          'en': 'zh2en',
//            'ja': '日本語',
          'ja':  'zh2jp',
//           'fr': 'Français',
           'fr':  'zh2fra',
//            'ru': 'Русский'
            'ru':'zh2ru'
        };
       const langName = langMap[lang] || '未知语言';
        
   //              window.open(`https://translate.google.com/?sl=${lang}&tl=zh-CN&text=${encodeURIComponent(text)}`, '_blank');
              window.open(`https://fanyi.baidu.com/mtpe-individual/transText?query=%20&lang=${langName}#/`, '_blank');
    });
});

// CTA按钮功能
document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        
        if (text === '立即体验') {
            // 滚动到翻译中心
            document.getElementById('translation')?.scrollIntoView({ behavior: 'smooth' });
        } else if (text === '了解更多') {
            // 滚动到关于我们
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 添加视差滚动效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.section-pattern');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(function() {
        document.body.style.transition = 'opacity 1s';
        document.body.style.opacity = '1';
    }, 100);
});

