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

    // ==========================================================================
    // 6. 行事曆主邏輯 (Calendar System)
    // ==========================================================================
    const monthYearText = document.getElementById('calendar-month-year');
    const calendarDaysContainer = document.getElementById('calendar-days');
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    const selectedDateTitle = document.getElementById('selected-date-title');
    const eventListContainer = document.getElementById('event-list-container');

    // 預設與備用行程資料 (當 Google 試算表尚未設定或載入失敗時使用)
    const backupEvents = {
        '2026-07-02': [{ type: 'booked', title: '傳統中式婚禮紀錄 - 板橋林家花園', time: '08:00 - 16:00' }],
        '2026-07-05': [{ type: 'temple', title: '新莊地藏庵大眾爺繞境紀錄攝錄', time: '13:00 - 22:00' }],
        '2026-07-11': [{ type: 'booked', title: '商業形象影片拍攝 - 品牌形象宣傳', time: '10:00 - 18:00' }],
        '2026-07-16': [{ type: 'temple', title: '南鯤鯓代天府進香祭典全程攝錄', time: '09:00 - 18:00' }],
        '2026-07-19': [{ type: 'booked', title: '個人藝術寫真拍攝 - 中式旗袍棚拍', time: '13:00 - 17:00' }],
        '2026-07-25': [{ type: 'temple', title: '北港朝天宮天上聖母出巡攝錄', time: '08:00 - 22:00' }],
        '2026-08-01': [{ type: 'booked', title: '短影音創作拍攝 - 社群短影音企劃', time: '14:00 - 18:00' }],
        '2026-08-08': [{ type: 'booked', title: '父親節全家福藝術照拍攝', time: '09:00 - 15:00' }],
        '2026-08-15': [{ type: 'temple', title: '基隆中元祭放水燈儀式紀錄攝錄', time: '18:00 - 23:30' }],
        '2026-08-22': [{ type: 'booked', title: '廟宇神尊雕刻與開光大典紀錄', time: '09:00 - 17:00' }]
    };

    let calendarEvents = { ...backupEvents };

    // ==========================================================================
    // 您的 Google 試算表發布連結
    // 請參閱教學將您的 Google 試算表發布為「分頁鍵分隔值 (.tsv)」格式，並將網址貼在下方：
    // ==========================================================================
    const googleSheetTsvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRmZw7kG2dezIO6tY8OIhJwIakEos9e_BRKWrQ0yBZvuJudtAOPGCVejUD-wB4HQi1uXfbfoKD6lEm0/pub?output=tsv'; // 例如：'https://docs.google.com/spreadsheets/d/e/.../pub?output=tsv'

    let currentYear = 2026;
    let currentMonth = 6; // 6 代表 7 月

    const renderCalendar = (year, month) => {
        // 清空舊的日曆單元格
        calendarDaysContainer.innerHTML = '';
        
        // 更新上方標題
        const monthNames = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
        monthYearText.textContent = `${year} 年 ${monthNames[month]} 月`;

        // 取得該月第一天是星期幾
        const firstDayIndex = new Date(year, month, 1).getDay();
        
        // 取得該月總共有幾天
        const totalDays = new Date(year, month + 1, 0).getDate();

        // 填充該月第一天之前的空白格子
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day-cell empty';
            calendarDaysContainer.appendChild(emptyCell);
        }

        // 填充該月的所有天數
        for (let day = 1; day <= totalDays; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day-cell';
            dayCell.textContent = day;

            // 格式化日期字串 'YYYY-MM-DD'
            const formattedMonth = String(month + 1).padStart(2, '0');
            const formattedDay = String(day).padStart(2, '0');
            const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

            // 檢查今天是否為當前日期
            const today = new Date();
            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayCell.classList.add('today');
            }

            // 檢查該日期是否有行程
            if (calendarEvents[dateStr] && calendarEvents[dateStr].length > 0) {
                const eventType = calendarEvents[dateStr][0].type;
                const dot = document.createElement('span');
                dot.className = `event-dot-indicator ${eventType}`;
                dayCell.appendChild(dot);
            }

            // 點擊日期單元格事件
            dayCell.addEventListener('click', () => {
                // 移除舊的選取狀態，並將此單元格設為 active
                document.querySelectorAll('.calendar-day-cell').forEach(cell => cell.classList.remove('active'));
                dayCell.classList.add('active');
                
                // 載入當天行程
                showDateEvents(dateStr, year, month + 1, day);
            });

            calendarDaysContainer.appendChild(dayCell);
        }
    };

    // 渲染行程面板內容
    const showDateEvents = (dateStr, year, month, day) => {
        selectedDateTitle.textContent = `${year} 年 ${month} 月 ${day} 日`;
        eventListContainer.innerHTML = '';

        const events = calendarEvents[dateStr];

        if (events && events.length > 0) {
            events.forEach(event => {
                const eventItem = document.createElement('div');
                eventItem.className = `event-item ${event.type}`;
                
                let iconClass = 'fa-calendar';
                let typeText = '已預約';
                if (event.type === 'booked') {
                    iconClass = 'fa-camera-retro';
                    typeText = '已預約檔期';
                } else if (event.type === 'temple') {
                    iconClass = 'fa-place-of-worship';
                    typeText = '民俗繞境攝錄';
                }

                let noteHTML = '';
                if (event.note) {
                    noteHTML = `
                        <div class="event-item-note" style="margin-top: 8px; font-size: 0.8rem; color: var(--text-sub); display: flex; align-items: flex-start; gap: 8px; border-top: 1px dashed rgba(212, 175, 55, 0.15); padding-top: 8px;">
                            <i class="fa-solid fa-circle-info" style="color: var(--gold); margin-top: 2px;"></i>
                            <span>備註：${event.note}</span>
                        </div>
                    `;
                }

                eventItem.innerHTML = `
                    <div class="event-item-title">${event.title}</div>
                    <div class="event-item-time">
                        <i class="fa-solid ${iconClass}"></i> <span>${typeText} | ${event.time}</span>
                    </div>
                    ${noteHTML}
                `;
                eventListContainer.appendChild(eventItem);
            });
        } else {
            // 沒有行程，顯示有空檔
            const freeItem = document.createElement('div');
            freeItem.className = 'event-item free';
            freeItem.innerHTML = `
                <div class="event-item-title">當日尚有預約空檔</div>
                <div class="event-item-time">
                    <i class="fa-solid fa-circle-check" style="color: #28a745;"></i> <span>歡迎透過 LINE 或 IG 聯絡我們預約！</span>
                </div>
            `;
            eventListContainer.appendChild(freeItem);
        }
    };

    // 預設選取今天行程
    const triggerDefaultDateSelection = () => {
        const today = new Date();
        if (today.getFullYear() === currentYear && today.getMonth() === currentMonth) {
            setTimeout(() => {
                const cells = document.querySelectorAll('.calendar-day-cell:not(.empty)');
                cells.forEach(cell => {
                    if (parseInt(cell.textContent) === today.getDate()) {
                        cell.click();
                    }
                });
            }, 100);
        } else {
            selectedDateTitle.textContent = '請點選日期查看行程';
            eventListContainer.innerHTML = `
                <div class="event-item" style="border-left-color: #555;">
                    <div class="event-item-title">請選擇月曆中的日期</div>
                    <div class="event-item-time">
                        <i class="fa-solid fa-mouse-pointer"></i> <span>點選左側日期即可查看當日行程詳情</span>
                    </div>
                </div>
            `;
        }
    };

    // 載入 Google 試算表行程
    const loadEventsFromGoogleSheet = async () => {
        if (!googleSheetTsvUrl) {
            console.log('未設定 Google 試算表網址，使用預設行程資料。');
            renderCalendar(currentYear, currentMonth);
            triggerDefaultDateSelection();
            return;
        }

        try {
            const response = await fetch(googleSheetTsvUrl);
            if (!response.ok) throw new Error('無法讀取試算表檔案');
            const data = await response.text();
            
            // 解析 TSV 資料
            const tempEvents = {};
            const lines = data.split(/\r?\n/);
            
            // 從第二行開始讀取 (跳過第一行標頭)
            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;
                
                // 使用 Tab (\t) 分隔欄位
                const cols = line.split('\t');
                if (cols.length >= 4) {
                    const date = cols[0].trim();  // YYYY-MM-DD
                    const typeRaw = cols[1].trim();  // 預約類型
                    const title = cols[2].trim(); // 行程名稱
                    const time = cols[3].trim();  // 拍攝時間
                    const note = cols[4] ? cols[4].trim() : ''; // 備註
                    
                    // 將中文下拉選單值或英文代碼轉換為對應樣式
                    let type = 'booked';
                    if (typeRaw === '已預約檔期' || typeRaw === 'booked') {
                        type = 'booked';
                    } else if (typeRaw === '民俗繞境攝錄' || typeRaw === 'temple') {
                        type = 'temple';
                    }
                    
                    if (date && type && title) {
                        if (!tempEvents[date]) {
                            tempEvents[date] = [];
                        }
                        tempEvents[date].push({ type, title, time, note });
                    }
                }
            }
            
            calendarEvents = tempEvents;
            console.log('成功從 Google 試算表同步行程資料：', calendarEvents);
        } catch (error) {
            console.error('Google 試算表讀取出錯，使用本機備用行程：', error);
            calendarEvents = { ...backupEvents };
        } finally {
            renderCalendar(currentYear, currentMonth);
            triggerDefaultDateSelection();
        }
    };

    // 月份切換按鈕事件
    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentYear, currentMonth);
        selectedDateTitle.textContent = '請點選日期查看行程';
        eventListContainer.innerHTML = `
            <div class="event-item" style="border-left-color: #555;">
                <div class="event-item-title">請選擇月曆中的日期</div>
                <div class="event-item-time">
                    <i class="fa-solid fa-mouse-pointer"></i> <span>點選左側日期即可查看當日行程詳情</span>
                </div>
            </div>
        `;
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentYear, currentMonth);
        selectedDateTitle.textContent = '請點選日期查看行程';
        eventListContainer.innerHTML = `
            <div class="event-item" style="border-left-color: #555;">
                <div class="event-item-title">請選擇月曆中的日期</div>
                <div class="event-item-time">
                    <i class="fa-solid fa-mouse-pointer"></i> <span>點選左側日期即可查看當日行程詳情</span>
                </div>
            </div>
        `;
    });

    // 初始化日曆並載入行程（優先從試算表讀取）
    loadEventsFromGoogleSheet();

});
