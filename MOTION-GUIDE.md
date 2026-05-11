# AD Motion Prototype - Motion Guide

다양한 확장 모션을 테스트할 수 있습니다.

## 모션 타입

### Motion 1: Scale from Activity AD
- Activity AD 위치에서 스케일로 확장
- 가장 직관적이고 자연스러운 모션
- `transform: scale(0.1) → scale(1)`

### Motion 2: Circular Reveal
- Activity AD 위치에서 원형으로 펼쳐짐
- 드라마틱한 효과
- `clip-path: circle`

### Motion 3: Slide Up
- 아래에서 위로 슬라이드
- 심플하고 빠른 느낌
- `transform: translateY(100%) → translateY(0)`

### Motion 4: Fade + Subtle Scale
- 부드러운 페이드 + 약간의 스케일
- 가장 부드럽고 우아한 모션
- `opacity + scale(0.95) → scale(1)`

### Motion 5: Rectangular Expand
- Activity AD 영역에서 사각형으로 확장
- 정확하고 명확한 느낌
- `clip-path: inset`

### Motion 6: Bounce Scale + Slide
- 통통 튀는 느낌의 스케일 + 슬라이드
- 재미있고 역동적인 모션
- `cubic-bezier(0.34, 1.56, 0.64, 1)` (elastic)

## 모션 변경 방법

### 방법 1: 코드에서 직접 변경
`script-v2.js` 파일에서:
```javascript
let currentMotion = 2; // 1-6 사이의 숫자로 변경
```

### 방법 2: 브라우저 콘솔에서 실시간 변경
1. 브라우저에서 개발자 도구 열기 (F12 또는 Cmd+Option+I)
2. Console 탭으로 이동
3. 다음 명령어 입력:
```javascript
setMotion(3) // 1-6 사이의 숫자
```
4. 페이지 새로고침 후 Activity AD 클릭해서 확인

## 추천

- **자연스러움**: Motion 1 또는 Motion 4
- **임팩트**: Motion 2 또는 Motion 5
- **재미**: Motion 6
- **심플함**: Motion 3

## 커스터마이징

`styles-v2.css` 파일에서 각 모션의 transition 속도와 easing을 조정할 수 있습니다.

예시:
```css
.fullscreen-ad.motion-1 {
    transition: ... 0.4s cubic-bezier(0.4, 0, 0.2, 1); /* 여기 수정 */
}
```
