# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # 개발 서버 시작 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 시작
npm run lint     # ESLint 실행
```

## Architecture Overview

**Next.js 16 App Router** 기반 스타터 템플릿. 테마, 반응형 레이아웃, ShadcnUI 컴포넌트가 미리 구성되어 있음.

### 디렉토리 구조

- `app/` — App Router 라우트. `layout.tsx`(루트 레이아웃 + Provider)와 페이지들 포함
- `components/layout/` — 전체 레이아웃 구성요소 (Header, Footer, Container, MobileNav)
- `components/theme/` — 다크/라이트 테마 토글 (`next-themes` 사용)
- `components/ui/` — ShadcnUI 컴포넌트들 (직접 수정 가능한 소스 파일)
- `lib/utils.ts` — `cn()` 유틸리티 (clsx + tailwind-merge)

### 핵심 패턴

**컴포넌트 스타일링**: `class-variance-authority(CVA)` + Radix UI + Tailwind CSS. 새 UI 컴포넌트는 `components/ui/`에 추가하고 ShadcnUI 패턴을 따를 것.

**경로 별칭**: `@/`는 프로젝트 루트를 가리킴 (`tsconfig.json`의 `paths` 설정).

**Server vs Client Components**: 기본은 Server Component. 브라우저 API나 React 훅이 필요한 경우에만 파일 상단에 `"use client"` 추가.

**테마**: `ThemeProvider`(next-themes)가 루트 레이아웃에서 감싸고 있음. CSS 변수는 `app/globals.css`에서 OKLCH 색공간으로 정의됨.

**폼**: `react-hook-form` + `zod` 조합 사용. `components/ui/form.tsx`에 통합되어 있음.

**알림**: `sonner` 토스트 라이브러리 사용. `<Toaster />`가 루트 레이아웃에 등록됨.

### Next.js 16 주요 변경사항

`node_modules/next/dist/docs/`에 이 버전의 공식 문서가 포함되어 있음. 기존 Next.js 지식과 다를 수 있는 API나 파일 컨벤션 작업 시 해당 문서를 먼저 확인할 것.
