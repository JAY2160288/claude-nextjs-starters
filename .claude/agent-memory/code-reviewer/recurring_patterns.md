---
name: Recurring Patterns and Anti-Patterns
description: 이 프로젝트에서 반복적으로 발견되는 코드 패턴, 안티패턴, 주의사항
type: project
---

## 확인된 패턴

### 올바르게 사용된 패턴
- Server/Client Component 분리: Header(Server) + MobileNav(Client), ThemeToggle(Client) 정확히 분리
- `as const` 타입 단언: buttonVariants, badgeVariants 배열에서 올바르게 사용
- `suppressHydrationWarning`: next-themes 사용 시 html 태그에 올바르게 적용
- `rel="noopener noreferrer"`: 외부 링크에 올바르게 적용
- `aria-label`: 아이콘 버튼에 일관되게 적용

### 발견된 안티패턴 / 이슈

1. **`{} as T` Context 초기화 패턴** (form.tsx)
   - `React.createContext<FormFieldContextValue>({} as FormFieldContextValue)`
   - null 대신 빈 객체 캐스팅 사용 — useFormField에서 null 체크가 getFieldState 호출 이후에 위치해 런타임 에러 가능성
   - 동일 패턴이 FormItemContext에도 반복

2. **sonner theme 타입 캐스팅** (sonner.tsx)
   - `theme as ToasterProps["theme"]` — next-themes와 sonner의 theme 타입 불일치로 인한 강제 캐스팅
   - 실제로는 "system" | "light" | "dark"가 일치하므로 런타임 위험은 낮으나 명시적 처리 부재

3. **navLinks 중복 정의**
   - header.tsx와 mobile-nav.tsx 양쪽에 동일한 navLinks 배열 정의
   - 단일 소스 부재

4. **하드코딩 데이터 (페이지 파일)**
   - page.tsx: techStack, features, buttonVariants, badgeVariants
   - about/page.tsx: packages, stack
   - 스타터킷 특성상 의도적일 수 있으나, 대형 프로젝트 확장 시 분리 필요

5. **Footer 연도 계산 (Server Component)**
   - `new Date().getFullYear()` — Server Component에서 빌드 시점 고정 가능성
   - 정적 생성(SSG) 시 빌드 연도가 박힘

6. **useFormField의 null 체크 순서 버그**
   - fieldContext 사용 후 null 체크 위치 오류

7. **viewport export 누락**
   - Next.js 16에서 viewport는 metadata와 별도 export 권장
   - layout.tsx에 viewport export 없음

8. **CardTitle이 div 엘리먼트 사용**
   - 의미론적으로 heading 태그(h3 등)가 적절하나 div 사용
