export const theme = {
  colors: {
    // 밝은 톤 / 배경용
    white: '#FFF5F2', // 전체 배경, 부드럽고 밝은 톤
    softPink: '#F5BABB', // 카드 내 서브 배경, 강조 포인트

    // 메인 / 오브젝트
    softMint: '#568F87', // 메인 UI 요소, 카드 배경 등
    deepTeal: '#064232', // 텍스트, 딥톤 포인트, 아이콘
  },
  layout: {
    headerHeight: '64px',
    maxContentWidth: '1200px',
    cardWidth: '300px',
    cardHeight: '180px',
  },
  fontSizes: {
    // Header
    header: {
      min: '18px', // 모바일 기준
      max: '24px', // 데스크톱 기준
      vw: '2vw', // 화면 비율
    },

    // 카드 타이틀
    cardTitle: {
      min: '16px',
      max: '20px',
      vw: '1.8vw',
    },

    // 카드 서브텍스트
    cardSub: {
      min: '12px',
      max: '16px',
      vw: '1.2vw',
    },

    // 일반 본문 텍스트
    body: {
      min: '14px',
      max: '18px',
      vw: '1.5vw',
    },

    // 버튼 텍스트
    button: {
      min: '14px',
      max: '16px',
      vw: '1.2vw',
    },
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
  },
};
