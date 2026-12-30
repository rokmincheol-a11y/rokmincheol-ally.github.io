// 피클웍스 1호 랜딩페이지 — 결제 링크 설정
//
// 판매 채널 등록이 끝나면 아래 세 곳의 따옴표 안에 URL만 넣으면
// 페이지의 구매 버튼이 바로 "구매하기 · 가격" 버튼으로 바뀝니다.
//   budget → 1호A 가계부 단품 (8,000원)
//   moving → 1호B 이사 체크리스트 단품 (8,000원)
//   bundle → 1호C 연말 묶음 팩 (13,000원)
// 비워 두면 "심사 진행 중 · 곧 구매 열림" 상태로 표시됩니다.
// https:// 로 시작하는 주소만 적용됩니다.

const CHECKOUT_URLS = {
  budget: "https://kmong.com/gig/984527",
  moving: "https://kmong.com/gig/984648",
  bundle: "https://kmong.com/gig/984720"
};

// app.js에서 읽을 수 있도록 window에도 올려 둡니다.
window.CHECKOUT_URLS = CHECKOUT_URLS;
