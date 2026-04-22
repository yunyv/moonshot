import { useEffect, useRef, useState } from "react";

import { RiveCard } from "./components/RiveCard";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { HeroScene } from "./components/HeroScene";
import {
  downloadAssets,
  doodleCards,
  heroInputPlaceholder,
  iconData,
  researchCards,
  showcaseDuration,
  showcaseItems,
} from "./data/site";
import { useCustomCursor, useFinePointer } from "./hooks/useCustomCursor";
import { useReveal } from "./hooks/useReveal";

function CtaPill({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a className="cta-pill" href={href} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <span className="cta-pill-arrow">
        <img src={iconData.arrow} alt="" />
      </span>
    </a>
  );
}

function HeroInput() {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    window.open("https://www.kimi.com/", "_blank", "noopener,noreferrer");
  };

  return (
    <div className="hero-input reveal is-visible">
      <div className="hero-input-border" />
      <div className="hero-input-area">
        <textarea
          value={value}
          rows={1}
          placeholder={heroInputPlaceholder}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit();
            }
          }}
        />
      </div>
      <div className="hero-input-actions">
        <button
          type="button"
          aria-label="发送"
          disabled={!value.trim()}
          onClick={handleSubmit}
        >
          <img src={iconData.send} alt="" />
        </button>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <HeroScene />
        <div className="hero-fade" />
      </div>

      <div className="hero-content site-shell">
        <p className="hero-tagline reveal is-visible">寻求将能源转化为智能的最优解</p>
        <HeroInput />
        <div className="hero-actions reveal is-visible">
          <CtaPill href="https://www.kimi.com/">体验 Kimi</CtaPill>
          <CtaPill href="https://platform.kimi.com/">体验 API</CtaPill>
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  const header = useReveal();
  const cards = useReveal({ threshold: 0.1 });

  return (
    <section id="research" className="research-section">
      <div className="site-shell research-inner">
        <div
          ref={header.ref as React.RefObject<HTMLDivElement>}
          className={`section-head reveal ${header.visible ? "is-visible" : ""}`}
        >
          <div>
            <h2>最新研究</h2>
            <p>我们的研究团队致力于实现 AGI，并为全球开源技术社区带来最新研究</p>
          </div>
          <CtaPill href="https://www.kimi.com/blog/">查看更多</CtaPill>
        </div>

        <div
          ref={cards.ref as React.RefObject<HTMLDivElement>}
          className={`research-grid ${cards.visible ? "stagger-visible" : ""}`}
        >
          {researchCards.map((card, index) => (
            <a
              key={card.title}
              className="research-card reveal"
              href={card.href}
              target="_blank"
              rel="noreferrer"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <img src={card.image} alt={card.title} />
              <div className="research-card-gradient" />
              <div className="research-card-copy">
                <span>{card.date}</span>
                <h3>{card.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const progressRef = useRef(0);
  const header = useReveal();
  const body = useReveal({ delay: 200 });

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const startedAt = performance.now() - progressRef.current * showcaseDuration;
    const timer = window.setInterval(() => {
      if (paused) {
        return;
      }

      const next = (performance.now() - startedAt) / showcaseDuration;

      if (next >= 1) {
        setActiveIndex((current) => (current + 1) % showcaseItems.length);
        setProgress(0);
        progressRef.current = 0;
        return;
      }

      setProgress(next);
      progressRef.current = next;
    }, 50);

    return () => window.clearInterval(timer);
  }, [activeIndex, paused]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) {
        return;
      }

      if (index === activeIndex) {
        video.currentTime = 0;
        void video.play().catch((error) => {
          console.error("Video autoplay failed", error);
        });
        return;
      }

      video.pause();
      video.currentTime = 0;
    });
  }, [activeIndex]);

  return (
    <section className="showcase-section" ref={sectionRef}>
      <div className="site-shell showcase-frame">
        {showcaseItems.map((item, index) => (
          <video
            key={item.title}
            ref={(element) => {
              videoRefs.current[index] = element;
            }}
            className={`showcase-video ${index === activeIndex ? "is-active" : ""}`}
            muted
            playsInline
            preload="metadata"
            src={item.video}
          />
        ))}

        <div className="showcase-overlay">
          <div
            ref={header.ref as React.RefObject<HTMLDivElement>}
            className={`showcase-heading reveal ${header.visible ? "is-visible" : ""}`}
          >
            <h2>轻松解决复杂难题</h2>
            <p>
              以新一代大模型能力为基座，支持深度研究、一键建站、智能制表及 PPT
              自主编辑，让复杂工作化繁为简
            </p>
          </div>

          <div
            ref={body.ref as React.RefObject<HTMLDivElement>}
            className={`showcase-body reveal ${body.visible ? "is-visible" : ""}`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="showcase-bars">
              {showcaseItems.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`showcase-bar ${index === activeIndex ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveIndex(index);
                    setProgress(0);
                    progressRef.current = 0;
                  }}
                >
                  {index === activeIndex ? (
                    <span
                      className="showcase-bar-fill"
                      style={{ height: `${Math.max(progress * 100, 0)}%` }}
                    />
                  ) : null}
                </button>
              ))}
            </div>

            <div className="showcase-copy">
              <div>
                <h3>{showcaseItems[activeIndex].title}</h3>
                <p>{showcaseItems[activeIndex].slogan}</p>
              </div>
              <CtaPill href={showcaseItems[activeIndex].href}>探索功能</CtaPill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DoodleSection() {
  const header = useReveal();
  const cards = useReveal({ threshold: 0.1 });

  return (
    <section className="doodle-section">
      <div className="site-shell doodle-inner">
        <div
          ref={header.ref as React.RefObject<HTMLDivElement>}
          className={`doodle-heading reveal ${header.visible ? "is-visible" : ""}`}
        >
          <h2>一念之间，万象 Kimi</h2>
          <p>节日、纪念日、话题... 每一个 Doodle 都是愉悦的惊喜，一键打开 Kimi 多重宇宙</p>
        </div>

        <div
          ref={cards.ref as React.RefObject<HTMLDivElement>}
          className={`doodle-grid ${cards.visible ? "stagger-visible" : ""}`}
        >
          {doodleCards.map((card, index) => (
            <article
              key={card.title}
              className="doodle-card reveal"
              style={{ transitionDelay: `${index * 120}ms` }}
              data-cursor-hover="true"
            >
              <RiveCard src={card.riv} title={card.title} />
              <div className="doodle-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownloadSection({
  downloadRef,
}: {
  downloadRef: React.RefObject<HTMLElement | null>;
}) {
  const reveal = useReveal();
  const iconRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      if (!iconRef.current) {
        return;
      }

      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      iconRef.current.style.transform = `perspective(500px) rotateX(${
        -y * 22
      }deg) rotateY(${x * 22}deg) scale(1.07)`;
    };

    const handleLeave = () => {
      if (iconRef.current) {
        iconRef.current.style.transform = "";
      }
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section id="download" ref={downloadRef} className="download-section">
      <div className="download-wireframe" aria-hidden="true">
        <img src={downloadAssets.wireframe} alt="" />
      </div>

      <div className="site-shell download-inner">
        <div
          ref={reveal.ref as React.RefObject<HTMLDivElement>}
          className={`download-panel reveal ${reveal.visible ? "is-visible" : ""}`}
        >
          <img
            ref={iconRef}
            className="download-kimi-icon"
            src={downloadAssets.kimiIcon}
            alt="Kimi"
          />
          <h2>为未来而生，现已可用。</h2>

          <div className="download-pills">
            <div className="download-popover">
              <button type="button" className="download-pill" data-cursor-hover="true">
                <img src={iconData.app} alt="" />
                <span>APP</span>
              </button>
              <div className="download-popover-panel qr-panel">
                <img src={downloadAssets.qrCode} alt="扫码下载 Kimi APP" />
                <span>扫码下载 Kimi APP</span>
              </div>
            </div>

            <a
              className="download-pill"
              href={downloadAssets.pluginHref}
              target="_blank"
              rel="noreferrer"
            >
              <img src={iconData.plugin} alt="" />
              <span>插件</span>
            </a>

            <div className="download-popover">
              <button type="button" className="download-pill" data-cursor-hover="true">
                <img src={iconData.desktop} alt="" />
                <span>桌面端</span>
              </button>
              <div className="download-popover-panel desktop-panel">
                <a href={downloadAssets.macHref} target="_blank" rel="noreferrer">
                  <img src={iconData.mac} alt="" />
                  <span>Mac OS</span>
                </a>
                <a href={downloadAssets.windowsHref} target="_blank" rel="noreferrer">
                  <img src={iconData.windows} alt="" />
                  <span>Windows</span>
                </a>
              </div>
            </div>
          </div>

          <a className="try-kimi" href={downloadAssets.appHref} target="_blank" rel="noreferrer">
            <div className="try-kimi-copy">
              <span className="muted">试试 Kimi</span>
              <span className="strong">立即体验 Kimi</span>
            </div>
            <span className="try-kimi-icon">
              <img src={iconData.send} alt="" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const finePointer = useFinePointer();
  const cursor = useCustomCursor(finePointer);
  const downloadRef = useRef<HTMLElement | null>(null);

  const scrollToDownload = () => {
    downloadRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {finePointer ? (
        <>
          <div
            className={`custom-cursor ${cursor.visible ? "is-visible" : ""} ${
              cursor.hovered ? "is-hovered" : ""
            }`}
            style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
          />
          <div
            className={`custom-cursor-dot ${cursor.visible ? "is-visible" : ""}`}
            style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
          />
        </>
      ) : null}

      <div className="page-shell">
        <SiteHeader onScrollToDownload={scrollToDownload} />
        <main>
          <HeroSection />
          <ResearchSection />
          <ShowcaseSection />
          <DoodleSection />
          <DownloadSection downloadRef={downloadRef} />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

export default App;
