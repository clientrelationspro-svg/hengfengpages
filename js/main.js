// ============================================
// 柘城县恒丰食品有限公司 - 主脚本
// Hengfeng Food - Main JavaScript
// ============================================

// --- Language Toggle ---
let currentLang = 'zh';

function setLang(lang) {
    currentLang = lang;
    const btn = document.getElementById('langSwitch');
    if (btn) {
        btn.className = 'lang-switch ' + (lang === 'zh' ? 'zh-active' : 'en-active');
    }
    // Store preference
    localStorage.setItem('hengfeng_lang', lang);
    // Update all i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18nData[lang] && i18nData[lang][key]) {
            // Handle multiline text (paragraphs with \n)
            const text = i18nData[lang][key];
            if (text.includes('\n\n') && el.tagName === 'P') {
                el.innerHTML = text.split('\n\n').join('<br><br>');
            } else {
                el.textContent = text;
            }
        }
    });
    // Update HTML lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

function toggleLang() {
    setLang(currentLang === 'zh' ? 'en' : 'zh');
}

// --- Mobile Menu Toggle ---
function toggleMobileMenu() {
    const nav = document.getElementById('nav');
    const overlay = document.getElementById('navOverlay');
    if (nav) {
        nav.classList.toggle('open');
        if (overlay) {
            overlay.classList.toggle('active');
        }
    }
}

// Close mobile menu when clicking overlay
document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('navOverlay');
    if (overlay) {
        overlay.addEventListener('click', function() {
            const nav = document.getElementById('nav');
            if (nav) nav.classList.remove('open');
            overlay.classList.remove('active');
        });
    }
});

// --- Navbar Collapse/Expand Toggle ---
function toggleNavbar() {
    const header = document.getElementById('header');
    const toggleBtn = document.getElementById('navbarToggle');
    if (header && toggleBtn) {
        header.classList.toggle('collapsed');
        toggleBtn.classList.toggle('collapsed');
        // 切换时确保导航栏可见，并重置滚动状态
        header.classList.remove('header-hidden');
        if (typeof lastScrollY !== 'undefined') {
            lastScrollY = window.scrollY;
        }
    }
}

// --- Mobile Dropdown Toggle ---
function toggleDropdown(e, li) {
    if (window.innerWidth <= 1024) {
        e.preventDefault();
        li.classList.toggle('open');
    }
}

// --- Header Scroll Effect ---
let lastScrollY = 0;
const scrollThreshold = 80; // 降低阈值，更快响应
const scrollDelta = 5; // 降低差值，更敏感

function handleScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    const currentScrollY = window.scrollY;

    // 阴影效果
    if (currentScrollY > 50) {
        header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }

    // 自动隐藏/显示导航栏
    // 如果导航栏是收起状态，不自动隐藏
    if (header.classList.contains('collapsed')) {
        header.classList.remove('header-hidden');
        lastScrollY = currentScrollY;
        return;
    }

    // 在页面顶部，始终显示
    if (currentScrollY <= scrollThreshold) {
        header.classList.remove('header-hidden');
        lastScrollY = currentScrollY;
        return;
    }

    // 向下滚动，隐藏导航栏
    if (currentScrollY > lastScrollY + scrollDelta) {
        header.classList.add('header-hidden');
        // 关闭移动菜单
        const nav = document.getElementById('nav');
        if (nav) nav.classList.remove('open');
        const overlay = document.getElementById('navOverlay');
        if (overlay) overlay.classList.remove('active');
    }
    // 向上滚动，显示导航栏
    else if (currentScrollY < lastScrollY - scrollDelta) {
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;
}

// --- Scroll Animations (Intersection Observer) ---
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card, .advantage-card, .cert-card, .value-card, .news-card, .process-step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// --- Contact Form Handling ---
function initContactForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Basic validation
        const name = form.querySelector('[name="name"]').value.trim();
        const company = form.querySelector('[name="company"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const country = form.querySelector('[name="country"]').value;
        const products = form.querySelectorAll('[name="products"]:checked');

        if (!name || !company || !email || !country || products.length === 0) {
            alert(currentLang === 'zh' ? '请填写所有必填字段！' : 'Please fill in all required fields!');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert(currentLang === 'zh' ? '请输入正确的邮箱格式！' : 'Please enter a valid email address!');
            return;
        }

        // Simulate form submission (in production, send to backend)
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        data.products = Array.from(products).map(cb => cb.value);
        console.log('Form submitted:', data);

        // Show success message
        const formContainer = form.parentElement;
        const successMsg = formContainer.querySelector('.form-success');
        if (successMsg) {
            form.style.display = 'none';
            successMsg.classList.add('show');
        }

        // In production, send to server endpoint
        // fetch('/api/inquiry', { method: 'POST', body: JSON.stringify(data), headers: {'Content-Type': 'application/json'} });
    });
}

// --- Smooth scroll for anchor links ---
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// --- Country dropdown population ---
function populateCountryDropdown() {
    const select = document.getElementById('countrySelect');
    if (!select) return;

    const countries = [
        'United States', 'Canada', 'Mexico', 'Brazil',
        'United Kingdom', 'France', 'Germany', 'Spain', 'Italy', 'Russia',
        'Turkey', 'Saudi Arabia', 'UAE', 'India', 'Pakistan',
        'Thailand', 'Vietnam', 'Malaysia', 'Indonesia', 'Japan', 'South Korea',
        'Australia', 'South Africa', 'Nigeria', 'Kenya'
    ];

    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        select.appendChild(option);
    });
}

// --- Initialize everything on DOM ready ---
document.addEventListener('DOMContentLoaded', function() {
    // Restore language preference
    const savedLang = localStorage.getItem('hengfeng_lang') || 'zh';
    setLang(savedLang);

    // Init features
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
    populateCountryDropdown();

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const nav = document.getElementById('nav');
            if (nav) nav.classList.remove('open');
        });
    });

    // Scroll handler
    window.addEventListener('scroll', handleScroll);
});
