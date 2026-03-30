# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
bun dev      # 개발 서버 시작 (http://localhost:3000)
bun build    # 프로덕션 빌드
bun start    # 프로덕션 서버 시작
bun lint     # ESLint 실행
```

ShadcnUI 컴포넌트 추가:
```bash
bunx shadcn add [component-name]
```

## Architecture Overview

**Next.js 16.2.1 + React 19 App Router** 기반 스타터 템플릿. 테마, 반응형 레이아웃, ShadcnUI 컴포넌트가 미리 구성되어 있음.

### 기술 스택

| 분류 | 패키지 | 비고 |
|------|--------|------|
| 프레임워크 | `next` 16.2.1 | App Router |
| UI | `react` / `react-dom` 19.2.4 | — |
| 스타일링 | `tailwindcss` v4 | config 파일 없음, @import 방식 |
| 애니메이션 | `tw-animate-css` | globals.css에서 import |
| 컴포넌트 | `shadcn` v4 + `radix-ui` v1 | style: radix-nova, **단일 패키지** |
| CVA | `class-variance-authority` | 컴포넌트 variant 관리 |
| 아이콘 | `lucide-react` | — |
| 테마 | `next-themes` | attribute="class", OKLCH 색공간 |
| 폼 | `react-hook-form` + `zod` + `@hookform/resolvers` | — |
| 알림 | `sonner` | 루트 레이아웃에 등록 |
| 유틸 | `clsx` + `tailwind-merge` | cn() 함수로 래핑 |

### 디렉토리 구조

- `app/` — App Router 라우트
  - `layout.tsx` — 루트 레이아웃 (ThemeProvider → TooltipProvider → Header/main/Footer/Toaster)
  - `page.tsx` — 홈페이지 (`/`)
  - `about/page.tsx` — 소개 페이지 (`/about`)
  - `globals.css` — Tailwind v4 import + CSS 변수 (OKLCH 색공간)
- `components/layout/` — 전체 레이아웃 구성요소
  - `header.tsx` — sticky 헤더 (로고, NavLinks, ThemeToggle, MobileNav)
  - `footer.tsx` — 푸터
  - `container.tsx` — 최대 너비 래퍼
  - `nav-links.tsx` — 데스크탑 네비게이션
  - `mobile-nav.tsx` — 모바일 Sheet 네비게이션
  - `current-year.tsx` — 현재 연도 표시 (Client Component)
- `components/theme/theme-toggle.tsx` — 다크/라이트 테마 토글
- `components/ui/` — ShadcnUI 컴포넌트 소스 (직접 수정 가능)
  - 현재: alert, avatar, badge, button, card, dialog, dropdown-menu, form, input, label, separator, sheet, skeleton, sonner, tooltip
- `lib/config.ts` — `siteConfig` (name, githubUrl) — 사이트 전역 설정
- `lib/nav.ts` — `navLinks` 배열 — 네비게이션 링크 중앙 관리
- `lib/utils.ts` — `cn()` 유틸리티 (clsx + tailwind-merge)
- `hooks/` — 커스텀 훅 디렉토리 (`@/hooks` 별칭 설정됨, 현재 미생성)

### 핵심 패턴

**컴포넌트 스타일링**: `class-variance-authority(CVA)` + `radix-ui` + Tailwind CSS. 새 UI 컴포넌트는 `components/ui/`에 추가하고 ShadcnUI 패턴을 따를 것.

> ⚠️ `radix-ui`는 **단일 패키지** (v1.4.3). 개별 `@radix-ui/react-*` 패키지가 아님.

**ShadcnUI 설정** (`components.json`):
- style: `"radix-nova"`
- 아이콘: lucide
- RSC: 활성화 (rsc: true)
- CSS 변수 사용 (cssVariables: true)

**경로 별칭** (`tsconfig.json` + `components.json`):
```
@/          → 프로젝트 루트
@/components → components/
@/components/ui → components/ui/
@/lib       → lib/
@/hooks     → hooks/
```

**Tailwind v4**: `tailwind.config.js` 없음. `app/globals.css`에서 직접 import:
```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
```
PostCSS 처리: `postcss.config.mjs` (플러그인: `@tailwindcss/postcss`).

**Server vs Client Components**: 기본은 Server Component. 브라우저 API나 React 훅이 필요한 경우에만 파일 상단에 `"use client"` 추가.

**테마**: `ThemeProvider`(next-themes)가 루트 레이아웃에서 `attribute="class"`, `defaultTheme="system"`으로 감싸고 있음. CSS 변수는 `app/globals.css`에서 OKLCH 색공간으로 정의됨. `suppressHydrationWarning` 필수.

**폰트**: `next/font/google`의 Geist Sans(`--font-geist-sans`), Geist Mono(`--font-geist-mono`). `<html>` 태그에 CSS 변수로 주입됨.

**전역 Provider 순서** (루트 레이아웃):
```
ThemeProvider → TooltipProvider → Header / main / Footer / Toaster
```

**사이트 설정 변경**: `lib/config.ts`의 `siteConfig` 수정. **네비게이션 수정**: `lib/nav.ts`의 `navLinks` 배열 수정.

**폼**: `react-hook-form` + `zod` + `@hookform/resolvers`. `components/ui/form.tsx`에 통합되어 있음.

**알림**: `sonner` 토스트. 루트 레이아웃의 `<Toaster />`로 등록됨.

## Next.js 16 주요 변경사항

`node_modules/next/dist/docs/`에 이 버전의 공식 문서가 포함되어 있음. 기존 Next.js 지식과 다를 수 있는 API나 파일 컨벤션 작업 시 해당 문서를 먼저 확인할 것.
