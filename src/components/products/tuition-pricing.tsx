// Component hiển thị các hình thức học và thông tin liên hệ tư vấn học phí (#tuition)
import { siteConfig } from "@/config/site";
import { PAGE_COPY, TUITION_INQUIRY_COPY } from "@/lib/i18n/translations";
import { getLessonFormats } from "@/services/course.service";
import type { LanguageCode } from "@/types";

interface TuitionPricingBlockProps {
  language: LanguageCode;
}

export function TuitionPricingBlock({ language }: TuitionPricingBlockProps) {
  const x = PAGE_COPY[language] || PAGE_COPY.en;
  const t = x.tuition;
  const inquiry = TUITION_INQUIRY_COPY[language] || TUITION_INQUIRY_COPY.en;
  const formats = getLessonFormats(language);

  return (
    <div className="offer-tuition" id="tuition">
      <div className="head">
        <div className="eyebrow">{t[0]}</div>
        <h2>{t[1]}</h2>
        <p>{t[2]}</p>
      </div>
      <div className="price-grid">
        {formats.map((item) => (
          <article className="price format-card" key={item.title}>
            <span className="early">{item.indexLabel}</span>
            <h3>{item.title}</h3>
            <p className="format-desc">{item.description}</p>
          </article>
        ))}
      </div>
      <div className="fees-callout">
        <p className="fees-callout-summary">{inquiry.summary}</p>
        <div className="fees-callout-title">{inquiry.feesLabel}</div>
        <div className="actions fees-callout-actions">
          <a className="btn btn-yellow" href="#register">
            <span>{inquiry.bookTrial}</span>
            <span className="free-pill">{inquiry.freeTag}</span>
          </a>
          <a
            className="btn btn-outline"
            href={siteConfig.support.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {inquiry.messageMessenger}
          </a>
        </div>
      </div>
      <p className="note">
        {t[8]} {t[9]}
      </p>
    </div>
  );
}

