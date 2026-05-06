/* -----------------------------------------
   [1. 데이터 보관함] 
   작품의 이름, 이미지, 설명을 여기서 관리합니다.
   나중에 작품을 바꾸고 싶으면 여기만 수정하세요!
   ----------------------------------------- */
const WORKS = [
    { 
        id: 1, 
        title: "추상적인 흐름", 
        img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800", 
        desc: "복잡한 데이터의 흐름을 예술적으로 표현한 디지털 아트워크입니다." 
    },
    { 
        id: 2, 
        title: "도시의 그림자", 
        img: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?w=800", 
        desc: "평범한 도시의 일상에서 발견한 기하학적인 그림자들을 포착했습니다." 
    },
    { 
        id: 3, 
        title: "미래형 디자인", 
        img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800", 
        desc: "네온 컬러와 입체감을 활용한 미래 지향적인 인터페이스 디자인입니다." 
    }
];

/* -----------------------------------------
   [2. 페이지 바꾸기 함수] 
   메뉴 버튼을 눌렀을 때 다른 화면을 보여줍니다.
   ----------------------------------------- */
window.showPage = function(pageId) {
    // 1. 모든 페이지(.page)에서 'active'라는 이름표를 떼서 숨깁니다.
    document.querySelectorAll('.page').forEach(p => { 
        p.classList.remove('active');
        p.style.display = 'none';
    });
   
    // 2. 모든 메뉴 버튼에서 'active-nav'(파란색 강조) 이름표를 뗍니다.
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active-nav'));
    
    // 3. 내가 클릭한 페이지(pageId)에만 'active' 이름표를 붙여서 보여줍니다.
    document.getElementById(pageId).style.display = 'block';
    document.getElementById(pageId).classList.add('active');
    
    // 4. 클릭한 메뉴 버튼에 'active-nav' 이름표를 붙여 파랗게 만듭니다.
    const targetBtn = document.getElementById('btn-' + pageId);
    if(targetBtn) targetBtn.classList.add('active-nav');

    // 5. 상단 메뉴바의 색상을 상황에 맞게 업데이트합니다.
    updateNavbar(pageId);
    
    // 6. 페이지 이동 시 화면을 맨 위로 자동으로 올립니다.
    window.scrollTo(0, 0);
};

/* -----------------------------------------
   [3. 상단 메뉴바 색상 변경] 
   홈 화면인지 다른 화면인지에 따라 메뉴바 색을 바꿉니다.
   ----------------------------------------- */
function updateNavbar(pageId) {
    const nav = document.getElementById('navbar');
    if (pageId === 'home') {
        // 홈 화면인데 스크롤도 안 했다면 배경을 투명하게 둡니다.
        if (window.scrollY < 50) {
            nav.classList.remove('scrolled');
        }
    } else {
        // 홈이 아닌 다른 페이지(갤러리 등)라면 항상 흰색 배경을 넣습니다.
        nav.classList.add('scrolled');
    }
}

/* -----------------------------------------
   [4. 팝업창(모달) 열기/닫기] 
   그림을 눌렀을 때 상세 설명을 띄웁니다.
   ----------------------------------------- */
window.openModal = function(id) {
    // 1. 내가 클릭한 그림의 ID로 보관함(WORKS)에서 정보를 찾습니다.
    const item = WORKS.find(w => w.id === id);
    if (!item) return;
    
    // 2. 찾은 정보를 팝업창의 이미지, 제목, 설명 칸에 각각 집어넣습니다.
    document.getElementById('modal-img').src = item.img;
    document.getElementById('modal-title').innerText = item.title;
    document.getElementById('modal-desc').innerText = item.desc;
    
    // 3. 숨겨져 있던 팝업창을 보여줍니다.
    const modal = document.getElementById('modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex'); // 화면 중앙 정렬을 위해 flex를 씁니다.
    
    // 4. 뒷배경이 움직이지 않게 스크롤을 막습니다.
    document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
    // 팝업창을 다시 숨기고 스크롤을 허용합니다.
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('modal').classList.remove('flex');
    document.body.style.overflow = 'auto';
};

/* -----------------------------------------
   [5. 웹사이트가 켜지자마자 실행되는 기능] 
   ----------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    // 1. [갤러리 그리기]: 보관함(WORKS)에 있는 만큼 그림 카드를 자동으로 만듭니다.
    const grid = document.getElementById('gallery-grid');
    if (grid) {
        grid.innerHTML = WORKS.map(w => `
            <div class="rounded-[30px] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all group" onclick="openModal(${w.id})">
                <div class="h-64 overflow-hidden">
                    <!-- 이미지가 마우스를 올리면 커지는 효과(group-hover:scale-110)를 줬습니다 -->
                    <img src="${w.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                </div>
                <div class="p-6 bg-white font-bold text-xl">${w.title}</div>
            </div>
        `).join(''); // 여러 개의 카드를 하나로 합쳐서 화면에 넣습니다.
    }

    // 2. [아이콘 그리기]: 화면에 있는 모든 아이콘 자리에 실제 그림을 그려넣습니다.
    if (window.lucide) {
        lucide.createIcons();
    }

    // 3. [스크롤 감시]: 스크롤을 내릴 때마다 메뉴바 색을 바꿀지 체크합니다.
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        // 현재 내가 '홈' 화면을 보고 있는지 확인합니다.
        const isHome = document.getElementById('home').classList.contains('active');
        
        if (window.scrollY > 50) {
            nav.classList.add('scrolled'); // 50픽셀 이상 내려가면 흰색 배경 추가
        } else if (isHome) {
            nav.classList.remove('scrolled'); // 홈 화면에서 맨 위라면 다시 투명하게
        }
    });
});