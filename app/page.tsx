import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Mark from "./components/Mark";
import FaqAccordion from "./components/FaqAccordion";
import NewsletterForm from "./components/NewsletterForm";
import FlavorInterestForm from "./components/FlavorInterestForm";

const stats = [
  { value: "28天", label: "低溫慢釀熟成" },
  { value: "100%", label: "茶葉現泡發酵" },
  { value: "<5g", label: "每 100ml 含糖量" },
];

const aboutFacts = [
  { label: "起源", value: "東亞傳統發酵飲品" },
  { label: "發酵菌種", value: "SCOBY 紅茶菌" },
  { label: "主要成分", value: "茶、水、糖、活菌" },
  { label: "風味特色", value: "微酸、微甜、天然氣泡" },
];

const benefits = [
  {
    title: "豐富活性益生菌",
    desc: "經雙重發酵產生多樣益生菌與有機酸，幫助維持腸道菌相平衡。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className="h-6 w-6">
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="4" r="1" />
        <circle cx="12" cy="20" r="1" />
        <circle cx="4" cy="12" r="1" />
        <circle cx="20" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: "天然茶多酚抗氧化",
    desc: "保留茶葉本身的多酚與兒茶素，陪你對抗日常氧化壓力。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 3c4 2 7 6 7 10a7 7 0 0 1-14 0c0-4 3-8 7-10Z" />
        <path d="M12 21V9" />
      </svg>
    ),
  },
  {
    title: "低糖，沒有負擔",
    desc: "二次發酵過程中菌母持續分解糖分，甜度輕盈不黏膩。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 3c3 4 6 8 6 11a6 6 0 0 1-12 0c0-3 3-7 6-11Z" />
      </svg>
    ),
  },
  {
    title: "溫和提振精神",
    desc: "咖啡因含量遠低於現泡茶飲，微氣泡帶來清爽不過度刺激的提神感。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className="h-6 w-6">
        <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
      </svg>
    ),
  },
  {
    title: "促進消化代謝",
    desc: "發酵產生的有機酸有助於消化道環境，飯後飲用更順口。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 4a8 8 0 1 0 8 8" />
        <path d="M20 8v4h-4" />
      </svg>
    ),
  },
  {
    title: "純植物發酵，無人工添加",
    desc: "僅以茶、水、糖與菌母發酵，不添加人工香料與色素。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 21v-7" />
        <path d="M12 14c0-4-3-6-7-6 0 4 3 7 7 6Z" />
        <path d="M12 14c0-5 3-8 7-8 0 5-3 8-7 8Z" />
      </svg>
    ),
  },
];

const steps = [
  { no: "01", title: "嚴選茶葉現泡", desc: "選用台灣高山烏龍與紅茶，現泡萃取茶湯作為發酵基底。" },
  { no: "02", title: "加入菌母與糖", desc: "加入紅茶菌（SCOBY）與甘蔗糖，啟動天然發酵反應。" },
  { no: "03", title: "一次發酵 7 天", desc: "室溫靜置約一週，菌母分解糖分並產生益生菌與酸度。" },
  { no: "04", title: "二次發酵調味", desc: "加入新鮮水果或花草入瓶二次發酵，自然產生細緻氣泡。" },
  { no: "05", title: "低溫封瓶熟成", desc: "冷藏慢熟成，鎖住風味與氣泡感，隨時開瓶即享新鮮。" },
];

const flavors = [
  { name: "經典原味", en: "Classic", field: "bg-[#d9a65c]", text: "text-[#201405]", note: "茶感厚實，酸甜平衡，康普茶的入門首選。", tags: ["低糖", "純素"] },
  { name: "蝶豆花檸檬", en: "Butterfly Pea Lemon", field: "bg-[#52658a]", text: "text-parchment", note: "夢幻漸層藍紫色，檸檬酸香提亮整體風味。", tags: ["低糖", "無咖啡因"] },
  { name: "桂花蜂蜜", en: "Osmanthus Honey", field: "bg-[#8a749f]", text: "text-parchment", note: "花香細緻優雅，蜂蜜尾韻溫潤回甘。", tags: ["舒壓香氣", "溫潤"] },
  { name: "生薑薄荷", en: "Ginger Mint", field: "bg-[#6a8963]", text: "text-parchment", note: "薄荷涼感搭配薑辣微嗆，氣泡感最鮮明。", tags: ["低糖", "純素"] },
  { name: "荔枝玫瑰", en: "Lychee Rose", field: "bg-[#b06878]", text: "text-parchment", note: "荔枝甜香與玫瑰花瓣交織，限定風味。", tags: ["限量", "純素"] },
  { name: "百香芒果", en: "Passionfruit Mango", field: "bg-[#d4873a]", text: "text-[#201405]", note: "熱帶果香奔放，酸甜比例恰到好處。", tags: ["低糖", "純素"] },
];

const featuredReview = {
  quote: "每天早上喝一瓶，氣泡感很舒服，而且真的不會太甜，已經變成我的生活儀式了。",
  name: "Chloe W.",
  role: "瑜伽教室老師",           
};

const otherReviews = [
  { quote: "本來對康普茶的酸味有點抗拒，薰衣草蜂蜜口味完全改變我的想法，香氣很優雅。", name: "Ray T.", role: "軟體工程師" },
  { quote: "推薦給想補充益生菌又不想喝太甜飲料的朋友，艾酵的糖度控制做得很細緻。", name: "Mia L.", role: "營養師" },
];

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Background />
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-16 pb-24 sm:px-8">
          <span className="kicker text-amber-deep">活菌發酵 · 手工釀造 · 台灣茶葉</span>
          <h1 className="font-display mt-5 max-w-3xl text-[2.6rem] font-black leading-[1.15] text-ink sm:text-6xl">
            慢慢發酵，
            <br />
            才喝得到的清爽。
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-8">
              <p className="max-w-md text-base leading-relaxed text-ink-soft">
                艾酵康普茶取台灣茶葉現泡，搭配紅茶菌二次發酵，釀出細緻氣泡與溫和酸甜——是我們想遞給你的，不急躁的飲品。
              </p>
              <div className="flex flex-wrap items-center gap-8">
                <a
                  href="#flavors"
                  className="bg-ink px-6 py-3 text-sm font-semibold tracking-[0.04em] text-parchment transition-opacity hover:opacity-85"
                >
                  探索口味系列
                </a>
                <a
                  href="#about"
                  className="border-b border-ink/40 pb-0.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  了解康普茶 →
                </a>
              </div>

              <div className="flex divide-x divide-ink/15 border-t border-ink/15 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1 px-3 first:pl-0 sm:px-6 md:px-8">
                    <span className="font-display text-xl font-bold text-ink sm:text-2xl md:text-3xl">
                      {stat.value}
                    </span>
                    <span className="text-[10px] tracking-wide text-ink-faint sm:text-[11px]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden h-80 items-center justify-center lg:flex">
              <Mark className="h-64 w-64 text-amber-deep opacity-80" />
              <span className="absolute right-0 top-1/2 origin-right translate-x-4 -translate-y-1/2 rotate-90 whitespace-nowrap text-[11px] font-semibold tracking-[0.3em] text-ink-faint">
                I-FERMENT — EST. 2026
              </span>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2 md:gap-10 lg:gap-14">
            <div className="relative">
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -left-2 -top-8 select-none text-[6.5rem] font-black text-ink/[0.04] sm:-left-3 sm:-top-12 sm:text-[9rem] lg:-top-16 lg:text-[11rem]"
              >
                酵
              </span>
              <div className="relative flex flex-col gap-4">
                <span className="kicker text-amber-deep">關於康普茶</span>
                <h2 className="font-display max-w-sm text-3xl font-bold text-ink sm:text-4xl">
                  發酵，是一種等待的工藝
                </h2>
                <p className="max-w-md leading-relaxed text-ink-soft">
                  康普茶（Kombucha）是以茶、糖與紅茶菌（SCOBY，又稱「菌母」）經長時間發酵製成的氣泡飲品。發酵過程中，菌母將茶湯中的糖分轉化為有機酸、天然氣泡與多樣的益生菌，造就特有的微酸、微甜與清爽口感。
                </p>
                <p className="max-w-md leading-relaxed text-ink-soft">
                  這項工藝起源於東亞，數千年來流傳於日常飲食文化。艾酵康普茶堅持小批量手工釀造，讓每一瓶都保留最完整的發酵風味。
                </p>
              </div>
            </div>

            <dl className="divide-y divide-ink/12 border-y border-ink/12 self-start">
              {aboutFacts.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-xs uppercase tracking-[0.15em] text-ink-faint">
                    {item.label}
                  </dt>
                  <dd className="font-display text-right text-sm font-medium text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Benefits */}
        <section id="benefits" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <span className="kicker text-amber-deep">健康功效</span>
          <h2 className="font-display mt-4 max-w-md text-3xl font-bold text-ink sm:text-4xl">
            每一口，都是身體能感覺到的用心
          </h2>

          <div className="mt-14 divide-y divide-ink/12 border-t border-ink/12">
            {benefits.map((item, i) => (
              <div
                key={item.title}
                className={`flex flex-col gap-5 py-9 md:flex-row md:items-center md:gap-10 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex items-center gap-5 md:w-72 md:shrink-0">
                  <span className="font-display text-sm text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-amber-deep">{item.icon}</span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-ink-soft">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <span className="kicker text-amber-deep">釀造工藝</span>
          <h2 className="font-display mt-4 max-w-md text-3xl font-bold text-ink sm:text-4xl">
            五個步驟，28 天慢工細釀
          </h2>

          {/* Tablet/desktop zig-zag timeline */}
          <div className="relative mt-16 hidden md:block">
            <div className="absolute left-1/2 top-2 bottom-2 w-px bg-ink/15" />
            <div className="flex flex-col gap-4">
              {steps.map((step, i) => (
                <div
                  key={step.no}
                  className="relative grid grid-cols-2 items-center gap-8 py-6 md:gap-10 md:py-7 lg:gap-16 lg:py-8"
                >
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber" />
                  {i % 2 === 0 ? (
                    <>
                      <div className="pr-6 text-right md:pr-8 lg:pr-10">
                        <span className="font-display block text-2xl font-bold text-ink-faint lg:text-3xl">
                          {step.no}
                        </span>
                        <h3 className="font-display mt-2 text-base font-semibold text-ink lg:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {step.desc}
                        </p>
                      </div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div className="pl-6 md:pl-8 lg:pl-10">
                        <span className="font-display block text-2xl font-bold text-ink-faint lg:text-3xl">
                          {step.no}
                        </span>
                        <h3 className="font-display mt-2 text-base font-semibold text-ink lg:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {step.desc}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Phone stacked timeline */}
          <div className="relative mt-12 md:hidden">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink/15" />
            <div className="flex flex-col gap-10">
              {steps.map((step) => (
                <div key={step.no} className="relative pl-8">
                  <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-amber" />
                  <span className="font-display block text-2xl font-bold text-ink-faint">
                    {step.no}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flavors */}
        <section id="flavors" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <span className="kicker text-amber-deep">精選口味</span>
          <h2 className="font-display mt-4 max-w-md text-3xl font-bold text-ink sm:text-4xl">
            六款風味，釀出屬於你的時刻
          </h2>

          <div className="mt-14 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {flavors.map((flavor) => (
              <div key={flavor.name} className="flex flex-col bg-parchment">
                <div className={`relative flex h-36 items-end p-5 ${flavor.field}`}>
                  <div className="noise-overlay absolute inset-0 opacity-40 mix-blend-multiply" />
                  <div className={`relative ${flavor.text}`}>
                    <h3 className="font-display text-xl font-bold">{flavor.name}</h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] opacity-70">
                      {flavor.en}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <p className="flex-1 text-sm leading-relaxed text-ink-soft">
                    {flavor.note}
                  </p>
                  <p className="text-xs tracking-wide text-ink-faint">
                    {flavor.tags.join("  ·  ")}
                  </p>
                  <div className="flex items-center justify-between border-t border-ink/10 pt-4">
                    <span className="text-xs tracking-wide text-ink-faint">
                      尚未開賣
                    </span>
                    <a
                      href="#flavor-survey"
                      className="text-xs font-semibold tracking-[0.05em] text-amber-deep transition-colors hover:text-ink"
                    >
                      登記興趣 →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Flavor interest survey */}
        <section id="flavor-survey" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="border border-ink/10 bg-parchment-dim/50 p-8 sm:p-12">
            <span className="kicker text-amber-deep">興趣調查</span>
            <h2 className="font-display mt-4 max-w-md text-3xl font-bold text-ink sm:text-4xl">
              產品尚未上市，先告訴我們你想喝哪一款
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              艾酵康普茶目前還在試驗階段，尚未正式販售。留下 Email
              並勾選你感興趣的口味，能幫助我們決定第一批量產要優先推出哪些風味。
            </p>
            <div className="mt-8">
              <FlavorInterestForm />
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <span className="kicker text-amber-deep">顧客迴響</span>

          <div className="relative mt-10">
            <span
              aria-hidden
              className="font-display pointer-events-none absolute -left-2 -top-10 select-none text-8xl leading-none text-amber/25"
            >
              “
            </span>
            <p className="font-display relative max-w-2xl text-2xl font-medium italic leading-snug text-ink sm:text-3xl">
              {featuredReview.quote}
            </p>
            <p className="relative mt-5 text-sm tracking-wide text-ink-faint">
              {featuredReview.name} — {featuredReview.role}
            </p>
          </div>

          <div className="mt-14 grid gap-10 border-t border-ink/12 pt-10 sm:grid-cols-2">
            {otherReviews.map((review) => (
              <div key={review.name}>
                <p className="text-sm leading-relaxed text-ink-soft">「{review.quote}」</p>
                <p className="mt-3 text-xs tracking-wide text-ink-faint">
                  {review.name} — {review.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="bg-ink px-5 py-20 text-parchment sm:px-8">
          <div className="mx-auto max-w-6xl">
            <span className="kicker text-amber">保持聯繫</span>
            <h2 className="font-display mt-4 max-w-md text-3xl font-bold sm:text-4xl">
              成為第一批嚐鮮的人
            </h2>
            <p className="mt-4 max-w-sm text-sm text-parchment/65">
              訂閱電子報，第一時間獲得新口味上市資訊與限定優惠。
            </p>
            <div className="mt-9">
              <NewsletterForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <span className="kicker text-amber-deep">常見問題</span>
          <h2 className="font-display mt-4 text-3xl font-bold text-ink">問答</h2>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
