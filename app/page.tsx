import Link from "next/link"
import { siteConfig } from "@/lib/config"
import {
  Zap,
  Shield,
  Palette,
  ExternalLink,
  ArrowRight,
  Info,
  Loader2,
} from "lucide-react"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// 기술 스택 배지 목록
const techStack = [
  "Next.js 16",
  "TypeScript",
  "TailwindCSS v4",
  "ShadcnUI",
  "lucide-react",
  "next-themes",
  "sonner",
  "react-hook-form",
  "zod",
]

// 주요 기능 카드
const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description:
      "설정 없이 즉시 시작할 수 있습니다. 필수 패키지와 컴포넌트가 모두 구성되어 있습니다.",
  },
  {
    icon: Shield,
    title: "타입 안전",
    description:
      "TypeScript와 Zod로 런타임 오류를 줄이고 안전한 코드를 작성할 수 있습니다.",
  },
  {
    icon: Palette,
    title: "모던 UI",
    description:
      "ShadcnUI 기반의 다크모드 지원, 완전 반응형 컴포넌트를 바로 활용하세요.",
  },
]

// 버튼 변형 예시
const buttonVariants = [
  { variant: "default" as const, label: "Default" },
  { variant: "outline" as const, label: "Outline" },
  { variant: "ghost" as const, label: "Ghost" },
  { variant: "destructive" as const, label: "Destructive" },
  { variant: "secondary" as const, label: "Secondary" },
]

// 배지 변형 예시
const badgeVariants = [
  { variant: "default" as const, label: "Default" },
  { variant: "secondary" as const, label: "Secondary" },
  { variant: "outline" as const, label: "Outline" },
  { variant: "destructive" as const, label: "Destructive" },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* ① Hero 섹션 */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* 배경 장식 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div className="h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        </div>

        <Container>
          <div className="flex flex-col items-center gap-6 text-center">
            <Badge variant="outline" className="gap-1.5">
              <Zap className="size-3" />
              Next.js 16 + ShadcnUI
            </Badge>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              모던 웹 개발을{" "}
              <span className="text-primary">더 빠르게</span> 시작하세요
            </h1>

            <p className="max-w-xl text-lg text-muted-foreground">
              검증된 기술 스택과 컴포넌트로 구성된 스타터킷.
              <br />
              설정 없이 바로 개발을 시작할 수 있습니다.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/about">
                  시작하기
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Separator />

      {/* ② 기술 스택 섹션 */}
      <section className="py-16">
        <Container>
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-2xl font-bold">기술 스택</h2>
            <p className="text-muted-foreground">
              검증된 라이브러리만 사용합니다
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Separator />

      {/* ③ Features 섹션 */}
      <section className="py-16">
        <Container>
          <div className="flex flex-col items-center gap-10">
            <div className="text-center">
              <h2 className="text-2xl font-bold">주요 기능</h2>
              <p className="mt-2 text-muted-foreground">
                어떤 프로젝트에서도 필요한 것들을 미리 준비했습니다
              </p>
            </div>

            <div className="grid w-full gap-4 sm:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <Card key={title}>
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Separator />

      {/* ④ 컴포넌트 쇼케이스 섹션 */}
      <section className="py-16">
        <Container>
          <div className="flex flex-col gap-10">
            <div className="text-center">
              <h2 className="text-2xl font-bold">컴포넌트 쇼케이스</h2>
              <p className="mt-2 text-muted-foreground">
                ShadcnUI 컴포넌트 변형을 미리 확인하세요
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* 버튼 변형 */}
              <Card>
                <CardHeader>
                  <CardTitle>Button</CardTitle>
                  <CardDescription>다양한 버튼 변형</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {buttonVariants.map(({ variant, label }) => (
                    <Button key={variant} variant={variant} size="sm">
                      {label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* 배지 변형 */}
              <Card>
                <CardHeader>
                  <CardTitle>Badge</CardTitle>
                  <CardDescription>다양한 배지 변형</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {badgeVariants.map(({ variant, label }) => (
                    <Badge key={variant} variant={variant}>
                      {label}
                    </Badge>
                  ))}
                </CardContent>
              </Card>

              {/* Alert */}
              <Card>
                <CardHeader>
                  <CardTitle>Alert</CardTitle>
                  <CardDescription>인라인 알림 메시지</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <Alert>
                    <Info className="size-4" />
                    <AlertTitle>안내</AlertTitle>
                    <AlertDescription>
                      ShadcnUI Alert 컴포넌트 예시입니다.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <Info className="size-4" />
                    <AlertTitle>경고</AlertTitle>
                    <AlertDescription>
                      Destructive variant 예시입니다.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Skeleton */}
              <Card>
                <CardHeader>
                  <CardTitle>Skeleton</CardTitle>
                  <CardDescription>로딩 플레이스홀더</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-3 w-32" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                  <Skeleton className="h-20 w-full rounded-lg" />
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="size-3 animate-spin" />
                    데이터 로딩 중...
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <Separator />

      {/* ⑤ CTA 섹션 */}
      <section className="bg-muted/40 py-24">
        <Container>
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="text-3xl font-bold">지금 바로 시작하세요</h2>
            <p className="max-w-md text-muted-foreground">
              모든 설정이 완료되어 있습니다. 클론하고 바로 개발을 시작하세요.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/about">
                  소개 보기
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  GitHub에서 보기
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
