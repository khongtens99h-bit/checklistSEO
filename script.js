const checklistData = [
    {
        id: 'category-keyword',
        title: 'TỪ KHÓA & INTENT',
        icon: 'key',
        items: [
            { id: 'kw-1', title: '1 từ khóa chính rõ ràng', desc: 'Xác định mốt từ khóa chính duy nhất làm trọng tâm cho bài viết.' },
            { id: 'kw-2', title: '5-10 từ khóa phụ liên quan', desc: 'Tìm và liệt kê các từ khóa phụ (LSI keywords) để làm phong phú nội dung.' },
            { id: 'kw-3', title: 'Nội dung match đúng intent', desc: 'Tìm hiểu -> giải thích; Mua hàng -> CTA, lợi ích; Không bị lệch chủ đề.' }
        ]
    },
    {
        id: 'category-title',
        title: 'TIÊU ĐỀ (Draft Title)',
        icon: 'type',
        items: [
            { id: 'tt-1', title: 'Có từ khóa chính', desc: 'Từ khóa chính xuất hiện tự nhiên, ưu tiên ở đầu tiêu đề.' },
            { id: 'tt-2', title: 'Có yếu tố thu hút', desc: 'Sử dụng các từ ngữ kích thích click (Top / Giá rẻ / Mới nhất / Năm hiện tại...).' },
            { id: 'tt-3', title: 'Không quá dài', desc: 'Tiêu đề nên giữ ở khoảng 60 ký tự để hiển thị tốt trên SERP.' },
            { id: 'tt-4', title: 'Chuẩn bị A/B test', desc: 'Nên có 2-3 tiêu đề nháp để chọn ra tiêu đề tốt nhất.' }
        ]
    },
    {
        id: 'category-meta',
        title: 'META DATA SEO',
        icon: 'layout',
        items: [
            { id: 'mt-1', title: 'Meta Title chuẩn', desc: '60-70 ký tự, có từ vựng thu hút, không trùng lặp (Ví dụ: [Từ khóa chính] + [lợi ích] + [yếu tố thu hút]).' },
            { id: 'mt-2', title: 'Meta Description hấp dẫn', desc: '250-300 ký tự, chứa từ khóa chính, viết tự nhiên tăng CTR, không spam keyword.' },
            { id: 'mt-3', title: 'Keyword (SEO tags - nếu dùng)', desc: '3-10 keyword liên quan, không nhồi nhét, có từ khóa chính.' }
        ]
    },
    {
        id: 'category-structure',
        title: 'CẤU TRÚC BÀI VIẾT',
        icon: 'layers',
        items: [
            { id: 'st-1', title: 'Cấu trúc 3 phần rõ ràng', desc: 'Có Mở bài (hook hấp dẫn), Thân bài (logic, mạch lạc), Kết bài (tóm tắt & kêu gọi).' },
            { id: 'st-2', title: 'Outline thẻ Heading chuẩn', desc: 'Phân cấp rõ ràng H1 (tiêu đề bài), H2 (mục chính), H3 (ý nhỏ).' },
            { id: 'st-3', title: 'Không viết dồn chữ', desc: 'Tránh viết văn bản thành 1 khối dài gây ngán cho người đọc.' }
        ]
    },
    {
        id: 'category-content',
        title: 'NỘI DUNG (Content Quality)',
        icon: 'file-text',
        items: [
            { id: 'ct-1', title: 'Độ dài bài viết', desc: '1500 - 2000 từ.' },
            { id: 'ct-2', title: 'Có giá trị thực', desc: 'Giải quyết được vấn đề thực sự của người đọc.' },
            { id: 'ct-3', title: 'Có insight / góc nhìn riêng', desc: 'Mang lại giá trị độc quyền, khác biệt so với các bài top Google.' },
            { id: 'ct-4', title: 'Có ví dụ / case thực tế', desc: 'Chứng minh bằng số liệu, ví dụ hình ảnh nếu có.' },
            { id: 'ct-5', title: 'Không lan man', desc: 'Tập trung giải quyết đúng ý định tìm kiếm, đi thẳng vào vấn đề.' }
        ]
    },
    {
        id: 'category-optimize',
        title: 'TỐI ƯU TỪ KHÓA',
        icon: 'target',
        items: [
            { id: 'op-1', title: 'Từ khóa chính trong Mở bài', desc: 'Xuất hiện tự nhiên trong 100 chữ đầu tiên.' },
            { id: 'op-2', title: 'Từ khóa chính trong Heading', desc: 'Có mặt ở 1-2 thẻ H2 hoặc H3.' },
            { id: 'op-3', title: 'Từ khóa chính trong Kết bài', desc: 'Nhắc lại nhẹ nhàng trước khi kết thúc bài.' },
            { id: 'op-4', title: 'Rải từ khóa phụ tự nhiên', desc: 'Sử dụng từ đồng nghĩa, từ liên quan một cách ngữ nghĩa, tuyệt đối không nhồi.' }
        ]
    },
    {
        id: 'category-images',
        title: 'HÌNH ẢNH',
        icon: 'image',
        items: [
            { id: 'im-1', title: 'Ghi chú vị trí chèn ảnh', desc: 'Đã đánh dấu rõ vị trí trong nội dung draft.' },
            { id: 'im-2', title: 'Có sẵn ALT Text', desc: 'Chuẩn bị sẵn thẻ Alt cho ảnh (mô tả ngắn ngọn bức ảnh có liên quan tới từ khóa).' },
            { id: 'im-3', title: 'Ảnh liên quan đến nội dung', desc: 'Không dùng ảnh chống cháy, ảnh phải bổ sung ý nghĩa cho đoạn văn đó.' }
        ]
    },
    {
        id: 'category-links',
        title: 'LIÊN KẾT & CTA',
        icon: 'link',
        items: [
            { id: 'ln-1', title: 'Chèn Internal link', desc: 'Đã có chỗ dự kiến chèn link nội bộ tới bài khác.' },
            { id: 'ln-2', title: 'Anchor text tự nhiên', desc: 'Từ ngữ chứa link (anchor text) gãy gọn, không ép buộc.' },
            { id: 'ln-3', title: 'Có ít nhất 1-2 CTA', desc: 'Lời kêu gọi hành động (Call To Action). Phù hợp mục tiêu: Bán hàng -> Mua ngay; Blog -> Đọc thêm/Chia sẻ.' }
        ]
    },
    {
        id: 'category-ux',
        title: 'TRẢI NGHIỆM ĐỌC & KIỂM TRA',
        icon: 'eye',
        items: [
            { id: 'ux-1', title: 'Câu ngắn, dễ hiểu', desc: 'Hạn chế câu quá dài, ngữ pháp phức tạp. Mỗi đoạn chỉ từ 2-4 dòng.' },
            { id: 'ux-2', title: 'Sử dụng Bullet list', desc: 'Dùng danh sách gạch đầu dòng để liệt kê cho dễ đọc.' },
            { id: 'ux-3', title: 'Ngôn từ dễ tiếp cận', desc: 'Không dùng từ ngữ quá chuyên ngành / học thuật khó hiểu (nếu đối tượng là người mới).' },
            { id: 'ux-4', title: 'Không lỗi chính tả', desc: 'Kiểm tra lỗi type, dấu câu cẩn thận.' },
            { id: 'ux-5', title: 'Flow đọc mượt mà', desc: 'Đọc lại một lần từ trên xuống dưới thấy cuốn hút, không vấp, không lặp ý.' },
            { id: 'ux-6', title: 'Có điểm nhấn', desc: 'In đậm các keyword tóm tắt, ý quan trọng để người đọc lướt cũng nắm được.' }
        ]
    }
];

// Initialize app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initApp();
});

function initApp() {
    const navLinks = document.getElementById('nav-links');
    const container = document.getElementById('checklist-container');
    const resetBtn = document.getElementById('reset-btn');
    const exportBtn = document.getElementById('export-btn');
    const importBtn = document.getElementById('import-btn');
    const importFile = document.getElementById('import-file');
    const articleTitleInput = document.getElementById('article-title');
    const totalItems = checklistData.reduce((acc, cat) => acc + cat.items.length, 0);

    // Load state from local storage
    let savedState = JSON.parse(localStorage.getItem('seo-checklist-state')) || {};

    // Initialize article title
    if (articleTitleInput && savedState.articleTitle) {
        articleTitleInput.value = savedState.articleTitle;
    }
    
    if (articleTitleInput) {
        articleTitleInput.addEventListener('input', (e) => {
            savedState.articleTitle = e.target.value;
            localStorage.setItem('seo-checklist-state', JSON.stringify(savedState));
        });
    }

    // Render Data
    checklistData.forEach(category => {
        // Nav Link
        const link = document.createElement('a');
        link.href = `#${category.id}`;
        link.className = 'nav-link';
        link.innerHTML = `
            <i data-lucide="${category.icon}" class="nav-link-icon"></i>
            <span>${category.title}</span>
        `;
        navLinks.appendChild(link);

        // Calculate Category Progress
        let checkedCount = 0;

        // Category Group
        const group = document.createElement('div');
        group.className = 'category-group';
        group.id = category.id;

        const itemsHTML = category.items.map(item => {
            const isChecked = savedState[item.id] ? 'checked' : '';
            if (isChecked) checkedCount++;

            return `
                <label class="check-item ${isChecked ? 'completed' : ''}" data-id="${item.id}">
                    <input type="checkbox" class="check-box" ${isChecked}>
                    <div class="item-content">
                        <div class="item-title">${item.title}</div>
                        ${item.desc ? `<div class="item-desc">${item.desc}</div>` : ''}
                    </div>
                </label>
            `;
        }).join('');

        group.innerHTML = `
            <div class="category-header">
                <div class="category-title">
                    <i data-lucide="${category.icon}" class="category-icon"></i>
                    ${category.title}
                </div>
                <div class="category-progress">
                    <span class="cat-count">${checkedCount}</span> / ${category.items.length}
                </div>
            </div>
            <div class="items-list">
                ${itemsHTML}
            </div>
        `;
        container.appendChild(group);
    });

    // Re-initialize icons for newly added HTML
    lucide.createIcons();

    // Event Listeners for checkboxes
    const checkboxes = document.querySelectorAll('.check-box');
    checkboxes.forEach(box => {
        box.addEventListener('change', (e) => {
            const label = e.target.closest('.check-item');
            const id = label.getAttribute('data-id');
            const isChecked = e.target.checked;

            // Update UI
            if (isChecked) {
                label.classList.add('completed');
            } else {
                label.classList.remove('completed');
            }

            // Save state
            savedState[id] = isChecked;
            localStorage.setItem('seo-checklist-state', JSON.stringify(savedState));

            // Update progress
            updateCategoryProgress(label.closest('.category-group'));
            updateOverallProgress();
        });
    });

    // Export button logic
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            let reportText = 'BÁO CÁO SEO CHECKLIST\n';
            reportText += '=====================\n';
            
            if (savedState.articleTitle) {
                reportText += `Tên bài viết: ${savedState.articleTitle}\n`;
            }
            reportText += '\n';
            
            checklistData.forEach(category => {
                reportText += `[${category.title}]\n`;
                category.items.forEach(item => {
                    const isChecked = savedState[item.id] ? true : false;
                    const status = isChecked ? '[✓]' : '[ ]';
                    reportText += `${status} ${item.title}\n`;
                });
                reportText += '\n';
            });
            
            const allChecked = Object.values(savedState).filter(val => val === true).length;
            const percentage = totalItems > 0 ? Math.round((allChecked / totalItems) * 100) : 0;
            reportText += `\nTỔNG TIẾN ĐỘ: ${allChecked} / ${totalItems} (${percentage}%)\n`;
            
            // Create Blob and trigger download
            const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            
            let filename = 'bao_cao_seo_checklist.txt';
            if (savedState.articleTitle) {
                // remove invalid file characters for safe filename
                const safeTitle = savedState.articleTitle.replace(/[\/\\?%*:|"<>]/g, '').trim().replace(/\s+/g, '_');
                if (safeTitle) {
                    filename = `SEO_${safeTitle}.txt`;
                }
            }
            a.download = filename;
            
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    // Import button logic
    if (importBtn && importFile) {
        importBtn.addEventListener('click', () => {
            importFile.click();
        });

        importFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(event) {
                const text = event.target.result;
                const lines = text.split('\n');
                
                // Parse Title
                const titleLine = lines.find(line => line.startsWith('Tên bài viết: '));
                if (titleLine) {
                    const parsedTitle = titleLine.replace('Tên bài viết: ', '').trim();
                    savedState.articleTitle = parsedTitle;
                    if (articleTitleInput) articleTitleInput.value = parsedTitle;
                }

                // Parse Checks
                lines.forEach(line => {
                    const lineStr = line.trim();
                    if (lineStr.startsWith('[✓]') || lineStr.startsWith('[ ]')) {
                        const isCheckedItem = lineStr.startsWith('[✓]');
                        const itemTitle = lineStr.substring(3).trim();
                        
                        checklistData.forEach(cat => {
                            cat.items.forEach(item => {
                                if (item.title === itemTitle) {
                                    savedState[item.id] = isCheckedItem;
                                    
                                    const checkbox = document.querySelector(`.check-item[data-id="${item.id}"] .check-box`);
                                    if (checkbox) {
                                        checkbox.checked = isCheckedItem;
                                        if (isCheckedItem) {
                                            checkbox.closest('.check-item').classList.add('completed');
                                        } else {
                                            checkbox.closest('.check-item').classList.remove('completed');
                                        }
                                    }
                                }
                            });
                        });
                    }
                });
                
                localStorage.setItem('seo-checklist-state', JSON.stringify(savedState));
                document.querySelectorAll('.category-group').forEach(group => {
                    updateCategoryProgress(group);
                });
                updateOverallProgress();

                importFile.value = '';
                alert('Đã nhập báo cáo checklist thành công!');
            };
            reader.readAsText(file);
        });
    }

    // Reset button
    resetBtn.addEventListener('click', () => {
        if (confirm('Bạn có chắc chắn muốn reset toàn bộ checklist?')) {
            localStorage.removeItem('seo-checklist-state');
            savedState = {};
            document.querySelectorAll('.check-box').forEach(box => {
                box.checked = false;
                box.closest('.check-item').classList.remove('completed');
            });
            document.querySelectorAll('.category-group').forEach(group => {
                updateCategoryProgress(group);
            });
            updateOverallProgress();
        }
    });

    // Smooth scroll for nav links & active state
    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);

            // set active
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            if (window.innerWidth <= 900) {
                document.getElementById('sidebar').classList.remove('open');
            }

            targetEl.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navigation observer for active state based on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                document.querySelectorAll('.nav-link').forEach(l => {
                    l.classList.remove('active');
                    if (l.getAttribute('href') === `#${id}`) {
                        l.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll('.category-group').forEach(group => observer.observe(group));

    // Mobile menu toggle
    const menuBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Initialize progress on first load
    updateOverallProgress();

    function updateCategoryProgress(groupEl) {
        const total = groupEl.querySelectorAll('.check-box').length;
        const checked = groupEl.querySelectorAll('.check-box:checked').length;
        groupEl.querySelector('.cat-count').textContent = checked;
    }

    function updateOverallProgress() {
        const allChecked = Object.values(savedState).filter(val => val === true).length;
        const percentage = totalItems > 0 ? Math.round((allChecked / totalItems) * 100) : 0;

        document.getElementById('overall-percentage').textContent = `${percentage}%`;
        document.getElementById('overall-progress').style.width = `${percentage}%`;
    }
}
