// script.js (整合后的版本)

document.addEventListener('DOMContentLoaded', () => {
    // 确保 GSAP 和 ScrollTrigger 已加载
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error("GSAP 或 ScrollTrigger 未加载。请检查 HTML 中的 <script> 标签。");
        return;
    }
    gsap.registerPlugin(ScrollTrigger); // 注册 ScrollTrigger 插件

    // =======================================================
    // 原生 JS 逻辑 (保持不变)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        if (scrollPosition > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // =======================================================
    // GSAP 动画逻辑：文本渐现 (新增部分)

    // 选择需要渐现的文本元素
    const featuresSection = document.getElementById('features'); // 获取整个 section 作为触发器
    const animatedTexts = featuresSection ? featuresSection.querySelectorAll('.animate-text-fade') : [];

    if (featuresSection && animatedTexts.length > 0) {
        gsap.from(animatedTexts, {
            // from() 动画：从这些初始状态渐变到 CSS 中定义的最终状态 (opacity: 1, translateY: 0)
            opacity: 0,
            y: 50, // 从下方 50px 处开始
            duration: 1.2, // 动画持续时间
            ease: "power2.out", // 缓动效果
            stagger: 0.3, // 元素之间有 0.3 秒的延迟，实现“依次”渐现
            scrollTrigger: {
                trigger: featuresSection, // 当这个 section 进入视口时触发
                start: "top 80%", // 当 section 顶部到达视口 80% 的位置时触发
                toggleActions: "play none none none", // 只播放一次，不反转
                // markers: true // 调试时可以打开
            }
        });
    } else {
        console.warn("GSAP 文本动画未执行：未找到 #features 区域或 .animate-text-fade 元素。");
    }

    // =======================================================
    // (如果需要，还可以继续添加其他元素的 GSAP 动画)
});