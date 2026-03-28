import type { Metadata } from "next"
import { siteConfig } from "@/lib/config"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Package, Layers, Zap } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "소개",
  description: "NextStarter 스타터킷 소개 페이지",
}

const packages = [
  {
    icon: Layers,
    name: "next-themes",
    description: "SSR 플래시 없는 다크모드. Next.js 표준 테마 라이브러리.",
    badge: "다크모드",
  },
  {
    icon: Zap,
    name: "sonner",
    description: "ShadcnUI 공식 권장 토스트 알림 라이브러리.",
    badge: "알림",
  },
  {
    icon: Package,
    name: "react-hook-form + zod",
    description: "성능 최적화된 폼 상태 관리와 TypeScript-first 스키마 검증.",
    badge: "폼",
  },
]

const stack = [
  { name: "Next.js 16", desc: "App Router, Server Components" },
  { name: "TypeScript", desc: "타입 안전한 개발 환경" },
  { name: "TailwindCSS v4", desc: "유틸리티 퍼스트 CSS 프레임워크" },
  { name: "ShadcnUI", desc: "Radix UI 기반 접근성 컴포넌트" },
  { name: "lucide-react", desc: "일관된 아이콘 시스템" },
]

export default function AboutPage() {
  return (
    <div className="py-16">
      <Container className="max-w-3xl">
        {/* 뒤로 가기 */}
        <Button variant="ghost" size="sm" className="mb-8 -ml-2" asChild>
          <Link href="/">
            <ArrowLeft className="size-4" />
            홈으로
          </Link>
        </Button>

        {/* 제목 */}
        <div className="mb-10">
          <Badge variant="secondary" className="mb-4">소개</Badge>
          <h1 className="text-4xl font-bold tracking-tight">
            NextStarter 소개
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            어떤 웹 프로젝트에서도 바로 사용할 수 있는 모던 스타터킷입니다.
            검증된 라이브러리를 조합해 바퀴를 재발명하지 않고 개발에 집중할 수 있습니다.
          </p>
        </div>

        <Separator className="mb-10" />

        {/* 팀 / 프로젝트 정보 */}
        <div className="mb-10 flex items-center gap-4">
          <Avatar className="size-14">
            <AvatarFallback className="text-lg font-bold">NS</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">NextStarter</p>
            <p className="text-sm text-muted-foreground">
              모던 웹 개발을 위한 오픈소스 스타터킷
            </p>
          </div>
        </div>

        {/* 기술 스택 */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold">기술 스택</h2>
          <div className="flex flex-col gap-2">
            {stack.map(({ name, desc }) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-lg border px-4 py-3"
              >
                <span className="font-medium">{name}</span>
                <span className="text-sm text-muted-foreground">{desc}</span>
              </div>
            ))}
          </div>
        </section>

        <Separator className="mb-10" />

        {/* 검증된 라이브러리 */}
        <section className="mb-10">
          <h2 className="mb-2 text-xl font-bold">검증된 라이브러리 사용</h2>
          <p className="mb-6 text-muted-foreground">
            바퀴를 재발명하지 않습니다. 커뮤니티에서 검증된 라이브러리를 선택했습니다.
          </p>
          <div className="flex flex-col gap-4">
            {packages.map(({ icon: Icon, name, description, badge }) => (
              <Card key={name}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="size-4 text-primary" />
                      </div>
                      <CardTitle className="text-base">{name}</CardTitle>
                    </div>
                    <Badge variant="outline">{badge}</Badge>
                  </div>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="mb-10" />

        {/* CTA */}
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4" />
              GitHub에서 보기
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">홈으로 돌아가기</Link>
          </Button>
        </div>
      </Container>
    </div>
  )
}
