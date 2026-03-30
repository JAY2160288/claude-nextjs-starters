---
name: Project Architecture
description: Next.js 16.2.1 App Router 스타터킷의 기술 스택, 파일 구조, 핵심 결정사항 요약
type: project
---

## 기술 스택 버전 (2026-03-28 기준)

- Next.js 16.2.1, React 19.2.4
- Tailwind CSS v4 (@tailwindcss/postcss)
- radix-ui ^1.4.3 (단일 패키지, 개별 @radix-ui/* 아님)
- shadcn ^4.1.0
- zod ^4.3.6 (v4 — API 변경 있음, v3와 다름)
- react-hook-form ^7.72.0, @hookform/resolvers ^5.2.2
- sonner ^2.0.7
- lucide-react ^1.7.0
- next-themes ^0.4.6
- tw-animate-css ^1.4.0

## 파일 구조

- `app/` — App Router 라우트 (layout.tsx, page.tsx, about/page.tsx)
- `components/layout/` — Header, Footer, Container, MobileNav
- `components/theme/` — ThemeToggle
- `components/ui/` — 15개 ShadcnUI 컴포넌트 (직접 수정 가능한 소스)
- `lib/utils.ts` — cn() 유틸리티

## 핵심 아키텍처 결정

- Server Component 기본, "use client"는 최소 사용 (올바르게 적용됨)
- CSS 변수 OKLCH 색공간 (globals.css)
- radix-ui 통합 패키지 사용 (개별 패키지 아님) — Tailwind v4에 맞춤
- `@theme inline` 패턴으로 CSS 변수를 Tailwind 토큰으로 매핑
- `data-slot` 패턴으로 컴포넌트 식별
- Viewport 설정 없음 (Next.js 16에서 별도 export 권장)

**Why:** 스타터킷으로 설계된 프로젝트이므로 보일러플레이트를 최소화하고 즉시 사용 가능한 상태를 목표로 함.
**How to apply:** 새 기능 추가 시 이 기술 스택 범위 안에서 제안할 것.
