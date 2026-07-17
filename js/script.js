/* ==========================================================================
   藝起境界影像工作室 - JavaScript 互動邏輯
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. 頂部導覽列滾動特效 (Header Scroll Effect)
    // ==========================================================================
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 初始化執行一次，防止重新整理頁面後滾動條已在下方


    // ==========================================================================
    // 2. 行動版選單切換 (Mobile Navigation Menu)
    // ==========================================================================
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    const toggleMenu = () => {
        mobileNavToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // 切換選單時鎖定背景滾動
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    const closeMenu = () => {
        mobileNavToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    mobileNavToggle.addEventListener('click', toggleMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // ==========================================================================
    // 3. 作品集分類篩選 (Portfolio Filter)
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除舊的 active 狀態，並為當前點擊的按鈕加入 active
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                // 如果是 'all' 或者該項目包含對應的分類 class，則顯示；否則隱藏
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                    // 增加淡入動畫
                    item.style.animation = 'zoomIn 0.5s ease forwards';
                } else {
                    item.classList.add('hide');
                    item.style.animation = 'none';
                }
            });
        });
    });


    // ==========================================================================
    // 4. 高質感作品燈箱效果 (Premium Lightbox)
    // ==========================================================================
    const lightbox = document.getElementById('portfolio-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxDesc = lightbox.querySelector('.lightbox-desc');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.prev-btn');
    const nextBtn = lightbox.querySelector('.next-btn');

    let currentItemIndex = 0;
    let activeFilterItems = []; // 儲存當前篩選出的所有項目，以便切換上下張

    // 取得當前可見的作品列表
    const updateActiveItemsList = () => {
        activeFilterItems = Array.from(portfolioItems).filter(item => !item.classList.contains('hide'));
    };

    // 載入燈箱內容
    const loadLightboxContent = (index) => {
        if (index < 0 || index >= activeFilterItems.length) return;
        currentItemIndex = index;
        
        const item = activeFilterItems[currentItemIndex];
        const img = item.querySelector('.portfolio-img');
        const title = item.getAttribute('data-title');
        const desc = item.getAttribute('data-desc');
        const categoryText = item.querySelector('.item-category').textContent;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightboxCategory.textContent = categoryText;
    };

    // 開啟燈箱
    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            updateActiveItemsList();
            const index = activeFilterItems.indexOf(item);
            loadLightboxContent(index);
            
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // 開啟燈箱時禁止背景滾動
        });
    });

    // 關閉燈箱
    const closeLightbox = () => {
        lightbox.style.display = 'none';
        // 如果行動版選單此時沒有開啟，恢復背景滾動
        if (!navMenu.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        // 如果點擊到內容包裝區以外的地方（即深色半透明背景），就關閉燈箱
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // 上一張 / 下一張 切換
    const showPrevItem = (e) => {
        e.stopPropagation(); // 防止點擊按鈕觸發關閉燈箱
        let newIndex = currentItemIndex - 1;
        if (newIndex < 0) {
            newIndex = activeFilterItems.length - 1; // 循環到最後一張
        }
        loadLightboxContent(newIndex);
    };

    const showNextItem = (e) => {
        e.stopPropagation(); // 防止點擊按鈕觸發關閉燈箱
        let newIndex = currentItemIndex + 1;
        if (newIndex >= activeFilterItems.length) {
            newIndex = 0; // 循環到第一張
        }
        loadLightboxContent(newIndex);
    };

    prevBtn.addEventListener('click', showPrevItem);
    nextBtn.addEventListener('click', showNextItem);

    // 鍵盤快速鍵支援 (Esc / 方向鍵)
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showPrevItem(e);
            } else if (e.key === 'ArrowRight') {
                showNextItem(e);
            }
        }
    });


    // ==========================================================================
    // 5. 預約諮詢表單處理 (Form Submission Simulator)
    // ==========================================================================
    const appointmentForm = document.getElementById('appointment-form');
    const formMessage = document.getElementById('form-message');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault(); // 阻止瀏覽器預設的重整頁面行為

            // 取得表單欄位資料
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const serviceType = document.getElementById('service-type').value;
            const message = document.getElementById('message').value.trim();

            // 顯示送出中狀態
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>處理中...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
            submitBtn.disabled = true;

            // 模擬伺服器傳送延遲 (1.5 秒)
            setTimeout(() => {
                // 重設按鈕狀態
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;

                if (name && phone && serviceType && message) {
                    // 成功回覆
                    formMessage.textContent = `感謝您的諮詢，${name}！我們已收到您的需求，將會盡速指派專人與您聯絡。`;
                    formMessage.className = 'form-response success';
                    
                    // 重設表單
                    appointmentForm.reset();
                } else {
                    // 失敗回覆
                    formMessage.textContent = '請填寫所有必填欄位 (*)。';
                    formMessage.className = 'form-response error';
                }

                // 5 秒後自動隱藏訊息
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 6000);
                
            }, 1500);
        });
    }

});
