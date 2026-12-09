// Phần 09: Video học thử mẫu trên YouTube (#sample-lesson)
import { siteConfig } from "@/config/site";
import { SAMPLE_LESSON_COPY } from "@/lib/i18n/translations";
import type { LanguageCode } from "@/types";

interface SampleLessonSectionProps {
  language: LanguageCode;
}

export function SampleLessonSection({ language }: SampleLessonSectionProps) {
  const copy = SAMPLE_LESSON_COPY[language] || SAMPLE_LESSON_COPY.en;

  return (
    <section className="section dark sample-lesson" id="sample-lesson">
      <div className="wrap">
        <span className="step-number">09</span>
        <div className="head">
          <div className="eyebrow sample-lesson-eyebrow">{copy.eyebrow}</div>
          <h2>{copy.title}</h2>
        </div>

        <div className="sample-video-wrap">
          <div className="sample-video-frame">
            <iframe
              src={siteConfig.links.sampleLessonEmbedUrl}
              title={copy.iframeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <a
            className="sample-youtube-link"
            href={siteConfig.links.sampleLessonWatchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.watchOnYoutube}
          </a>
        </div>
      </div>
    </section>
  );
}
