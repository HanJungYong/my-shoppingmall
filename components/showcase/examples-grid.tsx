"use client"

import { useState } from "react"
import {
  BarChart3,
  Bot,
  FileText,
  LayoutDashboard,
  Lock,
  Megaphone,
  ShoppingCart,
  Table2,
} from "lucide-react"
import { ExampleCard } from "./example-card"
import {
  DashboardPreview,
  ChatbotPreview,
  EcommercePreview,
  LandingPagePreview,
  ChartPreview,
  FormPreview,
  AuthPreview,
  TablePreview,
} from "./mini-previews"

const categories = ["전체", "앱", "마케팅", "데이터", "인증"] as const

const examples = [
  {
    title: "관리자 대시보드",
    description: "실시간 데이터를 시각화하는 모던한 관리자 대시보드. 차트, 테이블, 통계 카드를 포함합니다.",
    prompt: "관리자 대시보드를 만들어주세요. 매출 차트, 사용자 통계, 최근 주문 테이블을 포함해주세요.",
    icon: LayoutDashboard,
    preview: <DashboardPreview />,
    tags: ["Next.js", "차트", "테이블"],
    category: "앱",
  },
  {
    title: "AI 챗봇",
    description: "AI SDK를 활용한 실시간 스트리밍 챗봇. 마크다운 렌더링과 코드 하이라이팅을 지원합니다.",
    prompt: "AI 챗봇을 만들어주세요. 스트리밍 응답과 마크다운을 지원해야 합니다.",
    icon: Bot,
    preview: <ChatbotPreview />,
    tags: ["AI SDK", "스트리밍", "OpenAI"],
    category: "앱",
  },
  {
    title: "이커머스 상품 페이지",
    description: "상품 이미지 갤러리, 가격, 리뷰, 장바구니 기능을 갖춘 쇼핑몰 상품 페이지입니다.",
    prompt: "상품 상세 페이지를 만들어주세요. 이미지 갤러리, 가격, 리뷰, 장바구니 담기 기능이 필요합니다.",
    icon: ShoppingCart,
    preview: <EcommercePreview />,
    tags: ["Stripe", "Supabase", "이미지"],
    category: "앱",
  },
  {
    title: "SaaS 랜딩 페이지",
    description: "히어로 섹션, 기능 소개, 가격표, FAQ, CTA를 포함하는 완성도 높은 랜딩 페이지입니다.",
    prompt: "SaaS 제품의 랜딩 페이지를 만들어주세요. 히어로, 기능, 가격, FAQ 섹션이 필요합니다.",
    icon: Megaphone,
    preview: <LandingPagePreview />,
    tags: ["반응형", "애니메이션", "SEO"],
    category: "마케팅",
  },
  {
    title: "실시간 데이터 차트",
    description: "Recharts를 활용한 다양한 차트 유형. 라인, 바, 에리어, 파이 차트를 지원합니다.",
    prompt: "실시간 데이터 시각화 대시보드를 만들어주세요. 다양한 차트 유형을 보여주세요.",
    icon: BarChart3,
    preview: <ChartPreview />,
    tags: ["Recharts", "실시간", "시각화"],
    category: "데이터",
  },
  {
    title: "문의 폼 / 설문",
    description: "유효성 검사, 파일 업로드, 다단계 폼 등 다양한 폼 패턴을 구현합니다.",
    prompt: "다단계 문의 폼을 만들어주세요. 유효성 검사와 파일 업로드를 포함해주세요.",
    icon: FileText,
    preview: <FormPreview />,
    tags: ["폼 검증", "Server Actions", "Zod"],
    category: "마케팅",
  },
  {
    title: "로그인 / 인증",
    description: "소셜 로그인, 이메일/패스워드, OTP 등 다양한 인증 방식을 지원하는 인증 시스템입니다.",
    prompt: "Supabase Auth를 사용한 로그인 페이지를 만들어주세요. 소셜 로그인도 지원해주세요.",
    icon: Lock,
    preview: <AuthPreview />,
    tags: ["Supabase", "Auth", "소셜 로그인"],
    category: "인증",
  },
  {
    title: "데이터 테이블",
    description: "정렬, 필터, 페이지네이션, 검색 기능을 갖춘 고급 데이터 테이블입니다.",
    prompt: "사용자 관리 테이블을 만들어주세요. 검색, 정렬, 필터, 페이지네이션이 필요합니다.",
    icon: Table2,
    preview: <TablePreview />,
    tags: ["테이블", "필터", "페이지네이션"],
    category: "데이터",
  },
]

export function ExamplesGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("전체")

  const filtered = activeCategory === "전체"
    ? examples
    : examples.filter((e) => e.category === activeCategory)

  return (
    <section id="examples" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            어떤 것을 만들 수 있나요?
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground text-pretty">
            아래 예제 중 하나를 선택하거나, 원하는 것을 자유롭게 설명해주세요.
            v0가 코드를 생성해드립니다.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm transition-all ${
                activeCategory === cat
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((example) => (
            <ExampleCard key={example.title} {...example} />
          ))}
        </div>
      </div>
    </section>
  )
}
