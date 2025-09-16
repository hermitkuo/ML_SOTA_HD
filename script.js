// 文獻資料映射
const literatureData = {
    'overview': {
        title: '總覽',
        file: 'main.md'
    },
    'literature-1': {
        title: '文獻1：透析中低血壓預測的機器學習系統性回顧',
        file: '文獻1：透析中低血壓預測的機器學習系統性回顧.md'
    },
    'literature-2': {
        title: '文獻2：血液透析患者早期死亡率預測的深度學習方法',
        file: '文獻2：血液透析患者早期死亡率預測的深度學習方法.md'
    },
    'literature-3': {
        title: '文獻3：動靜脈瘻管狹窄的機器學習風險預測模型',
        file: '文獻3：動靜脈瘻管狹窄的機器學習風險預測模型.md'
    },
    'literature-4': {
        title: '文獻4：使用循環神經網路預測終末期腎病患者血紅蛋白軌跡',
        file: '文獻4：使用循環神經網路預測終末期腎病患者血紅蛋白軌跡.md'
    },
    'literature-5': {
        title: '文獻5：使用數據驅動機器學習算法預測透析充分性',
        file: '文獻5：使用數據驅動機器學習算法預測透析充分性.md'
    },
    'literature-6': {
        title: '文獻6：使用機器學習預測血液透析患者乾體重變化',
        file: '文獻6：使用機器學習預測血液透析患者乾體重變化.md'
    },
    'literature-7': {
        title: '文獻7：使用機器學習預測兒童和年輕成人維持性血液透析患者透析後血壓',
        file: '文獻7：使用機器學習預測兒童和年輕成人維持性血液透析患者透析後血壓.md'
    },
    'literature-8': {
        title: '文獻8：個人化動態超級學習在預測血液透析濾過對流量中的應用',
        file: '文獻8：個人化動態超級學習在預測血液透析濾過對流量中的應用.md'
    },
    'literature-9': {
        title: '文獻9：精準透析：利用大數據和人工智慧',
        file: '文獻9：精準透析：利用大數據和人工智慧.md'
    },
    'literature-10': {
        title: '文獻10：人工智慧和機器學習在預測血液透析患者透析中低血壓的系統性回顧',
        file: '文獻10：人工智慧和機器學習在預測血液透析患者透析中低血壓的系統性回顧.md'
    },
    'literature-11': {
        title: '文獻11：基於1D-CNN模型和可穿戴設備單導聯心電圖的透析患者高血鉀無創監測系統',
        file: '文獻11：基於1D-CNN模型和可穿戴設備單導聯心電圖的透析患者高血鉀無創監測系統.md'
    },
    'literature-12': {
        title: '文獻12：使用數據驅動機器學習算法預測透析充分性',
        file: '文獻12：使用數據驅動機器學習算法預測透析充分性.md'
    },
    'literature-13': {
        title: '文獻13：使用輕量級卷積神經網路和血流聲音信號預測血管通路狹窄',
        file: '文獻13：使用輕量級卷積神經網路和血流聲音信號預測血管通路狹窄.md'
    },
    'literature-14': {
        title: '文獻14：使用機器學習基於生化數據預測血流感染',
        file: '文獻14：使用機器學習基於生化數據預測血流感染.md'
    },
    'literature-15': {
        title: '文獻15：多模態機器學習預測老年人30日再入院風險',
        file: '文獻15：多模態機器學習預測老年人30日再入院風險.md'
    },
    'literature-16': {
        title: '文獻16：使用機器學習模型預測血液透析患者每月iPTH水平',
        file: '文獻16：使用機器學習模型預測血液透析患者每月iPTH水平.md'
    },
    'literature-17': {
        title: '文獻17：危重患者接受腎臟替代治療時透析中低血壓預測因子系統性回顧',
        file: '文獻17：危重患者接受腎臟替代治療時透析中低血壓預測因子系統性回顧.md'
    },
    'literature-18': {
        title: '文獻18：SHAP結合機器學習預測維持性血液透析患者死亡率風險回顧性研究',
        file: '文獻18：SHAP結合機器學習預測維持性血液透析患者死亡率風險回顧性研究.md'
    },
    'summary': {
        title: '進度總結',
        file: '透析相關機器學習文獻分析進度總結.md'
    },
    'links': {
        title: '文獻連結清單',
        file: '完整文獻連結清單（21篇）.md'
    }
};

// 全域變數
let currentPage = 'overview';
let markdownCache = new Map();

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    addBackToTopButton();
    addKeyboardNavigation();
    addMobileNavButton();

    // 監聽窗口大小變化
    window.addEventListener('resize', handleResize);
});

// 初始化應用程式
function initializeApp() {
    // 檢查 URL 參數
    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');

    if (page && literatureData[page]) {
        showPage(page);
    } else {
        showPage('overview');
    }

    // 點擊外部關閉下拉選單
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.literature-nav')) {
            closeDropdown();
        }
    });
}

// 顯示指定頁面
async function showPage(pageId) {
    if (!literatureData[pageId]) {
        console.error('找不到頁面:', pageId);
        return;
    }

    currentPage = pageId;
    updateActiveNavButton(pageId);
    updateURL(pageId);

    const contentElement = document.getElementById('page-content');
    contentElement.innerHTML = '<div class="loading">載入中...</div>';

    try {
        const content = await loadMarkdownContent(literatureData[pageId].file);
        displayContent(content, literatureData[pageId].title);
    } catch (error) {
        console.error('載入內容時發生錯誤:', error);
        contentElement.innerHTML = `
            <div class="error">
                <h3>載入失敗</h3>
                <p>無法載入 "${literatureData[pageId].title}" 的內容。</p>
                <p>錯誤訊息: ${error.message}</p>
            </div>
        `;
    }
}

// 載入 Markdown 內容
async function loadMarkdownContent(filename) {
    // 檢查快取
    if (markdownCache.has(filename)) {
        return markdownCache.get(filename);
    }

    try {
        const response = await fetch(filename);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const text = await response.text();
        markdownCache.set(filename, text);
        return text;
    } catch (error) {
        throw new Error(`無法載入檔案 "${filename}": ${error.message}`);
    }
}

// 顯示內容
function displayContent(markdownText, title) {
    const contentElement = document.getElementById('page-content');

    // 使用 marked.js 轉換 Markdown
    const htmlContent = marked.parse(markdownText);

    contentElement.innerHTML = `
        <div class="page-indicator">
            <h3>${title}</h3>
        </div>
        <div class="markdown-content">
            ${htmlContent}
        </div>
    `;

    // 滾動到頂部
    window.scrollTo(0, 0);

    // 處理表格響應式
    makeTablesResponsive();

    // 為外部連結添加新視窗開啟
    addTargetBlankToExternalLinks();
}

// 更新活動導航按鈕
function updateActiveNavButton(pageId) {
    // 移除所有活動狀態
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // 添加活動狀態
    if (pageId.startsWith('literature-')) {
        document.querySelector('.dropdown-toggle').classList.add('active');
    } else {
        const activeButton = document.getElementById(`nav-${pageId}`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
    }
}

// 更新 URL
function updateURL(pageId) {
    const newURL = new URL(window.location);
    newURL.searchParams.set('page', pageId);
    window.history.pushState({page: pageId}, '', newURL);
}

// 切換下拉選單
function toggleDropdown() {
    const dropdown = document.getElementById('literature-dropdown');
    const arrow = document.querySelector('.dropdown-arrow');

    dropdown.classList.toggle('show');
    arrow.classList.toggle('rotated');
}

// 關閉下拉選單
function closeDropdown() {
    const dropdown = document.getElementById('literature-dropdown');
    const arrow = document.querySelector('.dropdown-arrow');

    dropdown.classList.remove('show');
    arrow.classList.remove('rotated');
}

// 使表格響應式
function makeTablesResponsive() {
    const tables = document.querySelectorAll('.markdown-content table');
    tables.forEach(table => {
        if (!table.parentNode.classList.contains('table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            wrapper.style.overflowX = 'auto';
            wrapper.style.margin = '1rem 0';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
}

// 為外部連結添加新視窗開啟
function addTargetBlankToExternalLinks() {
    const links = document.querySelectorAll('.markdown-content a');
    links.forEach(link => {
        if (link.href && (link.href.startsWith('http://') || link.href.startsWith('https://'))) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
    });
}

// 添加返回頂部按鈕
function addBackToTopButton() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = '↑';
    button.title = '返回頂部';
    button.onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});

    document.body.appendChild(button);

    // 滾動事件監聽
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    });
}

// 添加鍵盤導航
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        // Alt + 數字鍵快速導航
        if (event.altKey && event.key >= '1' && event.key <= '9') {
            event.preventDefault();
            const pageIndex = parseInt(event.key) - 1;
            const pageIds = Object.keys(literatureData);
            if (pageIndex < pageIds.length) {
                showPage(pageIds[pageIndex]);
            }
        }

        // ESC 關閉下拉選單
        if (event.key === 'Escape') {
            closeDropdown();
        }
    });
}

// 瀏覽器後退/前進按鈕支援
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.page) {
        showPage(event.state.page);
    } else {
        const urlParams = new URLSearchParams(window.location.search);
        const page = urlParams.get('page') || 'overview';
        showPage(page);
    }
});

// 側邊欄控制函數
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('collapsed');
}

// 手機版側邊欄控制
function toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');

    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('mobile-open');

        if (sidebar.classList.contains('mobile-open')) {
            // 創建遮罩層如果不存在
            if (!overlay) {
                const newOverlay = document.createElement('div');
                newOverlay.className = 'mobile-overlay';
                newOverlay.onclick = closeMobileSidebar;
                document.body.appendChild(newOverlay);
            }
            document.querySelector('.mobile-overlay').classList.add('show');
        } else {
            if (overlay) {
                overlay.classList.remove('show');
            }
        }
    }
}

// 關閉手機版側邊欄
function closeMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');

    sidebar.classList.remove('mobile-open');
    if (overlay) {
        overlay.classList.remove('show');
    }
}

// 添加手機版導航按鈕到header
function addMobileNavButton() {
    if (window.innerWidth <= 768) {
        const header = document.querySelector('header');
        let mobileNavButton = document.querySelector('.mobile-nav-button');

        if (!mobileNavButton) {
            mobileNavButton = document.createElement('button');
            mobileNavButton.className = 'mobile-nav-button';
            mobileNavButton.innerHTML = '☰';
            mobileNavButton.style.cssText = `
                position: absolute;
                top: 1rem;
                left: 1rem;
                background: rgba(255,255,255,0.9);
                border: none;
                font-size: 1.5rem;
                padding: 0.5rem;
                border-radius: 5px;
                cursor: pointer;
                z-index: 1003;
            `;
            mobileNavButton.onclick = toggleMobileSidebar;
            header.appendChild(mobileNavButton);
        }
    } else {
        const mobileNavButton = document.querySelector('.mobile-nav-button');
        if (mobileNavButton) {
            mobileNavButton.remove();
        }
    }
}

// 窗口大小改變時的處理
function handleResize() {
    addMobileNavButton();

    // 如果從小螢幕切換到大螢幕，關閉手機版導航
    if (window.innerWidth > 768) {
        closeMobileSidebar();
        const overlay = document.querySelector('.mobile-overlay');
        if (overlay) {
            overlay.remove();
        }
    }
}

// 導出函數供 HTML 使用
window.showPage = showPage;
window.toggleDropdown = toggleDropdown;
window.toggleSidebar = toggleSidebar;
window.toggleMobileSidebar = toggleMobileSidebar;