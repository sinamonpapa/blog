// 모바일 메뉴 토글
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

menuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
});

// 카테고리 필터 (필터 탭)
const filterBtns = document.querySelectorAll('.filter-btn');
const postCards = document.querySelectorAll('.post-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;

        postCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// 상단 네비게이션 카테고리 클릭도 필터 연동
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        const category = link.dataset.category;

        // 필터 탭도 동기화
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });

        postCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        // 포스트 섹션으로 부드럽게 스크롤
        document.querySelector('.posts-section').scrollIntoView({ behavior: 'smooth', block: 'start' });

        // 모바일 메뉴 닫기
        mainNav.classList.remove('open');
    });
});

// 뉴스레터 구독
const newsletterForm = document.getElementById('newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const btn = newsletterForm.querySelector('button');

    btn.textContent = '구독 완료!';
    btn.style.background = '#2d9e6b';
    input.value = '';
    input.disabled = true;
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = '구독';
        btn.style.background = '';
        input.disabled = false;
        btn.disabled = false;
    }, 3000);
});

// 더 보기 버튼
const loadMoreBtn = document.getElementById('load-more-btn');

loadMoreBtn.addEventListener('click', () => {
    loadMoreBtn.textContent = '준비 중입니다 :)';
    loadMoreBtn.disabled = true;
    setTimeout(() => {
        loadMoreBtn.textContent = '포스트 더 보기';
        loadMoreBtn.disabled = false;
    }, 2000);
});

// 사이드바 카테고리 클릭도 필터 연동
document.querySelectorAll('.category-list a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;

        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });

        navLinks.forEach(l => {
            l.classList.toggle('active', l.dataset.category === category);
        });

        postCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        document.querySelector('.posts-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
