import Link from "next/link"
import { Container } from "@/components/layout/container"
import { Separator } from "@/components/ui/separator"
import { CurrentYear } from "@/components/layout/current-year"

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/40">
      <Container>
        <div className="grid gap-8 py-10 sm:grid-cols-3">
          {/* 브랜드 */}
          <div className="flex flex-col gap-2">
            <p className="text-base font-bold">
              Next<span className="text-primary">Starter</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Next.js 기반 모던 웹 스타터킷
            </p>
          </div>

          {/* 빠른 링크 */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">링크</p>
            <div className="flex flex-col gap-1">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                홈
              </Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                소개
              </Link>
            </div>
          </div>

          {/* 기술 스택 */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">기술 스택</p>
            <p className="text-sm text-muted-foreground">
              Next.js · TypeScript · TailwindCSS · ShadcnUI
            </p>
          </div>
        </div>

        <Separator />

        <div className="py-6 text-center text-sm text-muted-foreground">
          © <CurrentYear /> NextStarter. MIT License.
        </div>
      </Container>
    </footer>
  )
}
