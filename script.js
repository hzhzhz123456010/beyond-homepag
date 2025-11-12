// 모바일 메뉴(햄버거) 기능을 위한 함수
const navSlide = () => {
    // 필요한 HTML 요소들을 선택합니다.
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // 햄버거 아이콘을 클릭했을 때 실행될 이벤트 리스너를 추가합니다.
    burger.addEventListener('click', () => {
        // 1. 내비게이션 메뉴를 토글(나타내거나 숨김)합니다.
        nav.classList.toggle('nav-active');

        // 2. 내비게이션 링크들에 애니메이션 효과를 줍니다.
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = ''; // 애니메이션이 있으면 초기화
            } else {
                // 0.5초 딜레이를 주면서 순차적으로 나타나게 합니다.
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // 3. 햄버거 아이콘을 'X' 모양으로 토글합니다.
        burger.classList.toggle('toggle');
    });
}

// navSlide 함수를 실행합니다.
navSlide();