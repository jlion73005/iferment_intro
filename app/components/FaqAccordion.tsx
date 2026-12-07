"use client";

import { useState } from "react";

const faqs = [
  {
    q: "艾酵康普茶含有酒精嗎？",
    a: "發酵過程會產生微量天然酒精，依法規控制在 0.5% ABV 以下，與一般無酒精飲品相近，成人適量飲用無需擔心。",
  },
  {
    q: "含咖啡因嗎？",
    a: "以茶葉為發酵基底，含少量咖啡因，但發酵過程會分解部分咖啡因，含量遠低於一杯現泡茶或咖啡。",
  },
  {
    q: "孕婦、哺乳或小孩可以喝嗎？",
    a: "由於含微量酒精與活菌，建議孕婦、哺乳中的媽媽、幼童及免疫力低下者先諮詢醫師意見後再飲用。",
  },
  {
    q: "開瓶後要如何保存？",
    a: "請冷藏保存並於 3 天內飲用完畢。瓶內仍含活性氣泡，開瓶時請緩慢旋開瓶蓋，避免液體噴濺。",
  },
  {
    q: "保存期限多久？",
    a: "未開瓶於冷藏狀態下建議於製造日起 30 天內飲用完畢，風味與氣泡感最佳，請避免高溫或陽光直射存放。",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="hairline">
      {faqs.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.q} className="border-b border-ink/12">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-start gap-5 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display pt-0.5 text-sm text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-medium text-ink">{item.q}</span>
              <span className="shrink-0 pt-0.5 text-lg text-amber-deep">
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="max-w-xl pb-6 pl-9 text-sm leading-relaxed text-ink-soft">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
