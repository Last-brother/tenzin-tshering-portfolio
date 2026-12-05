import React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import "./portfolio-folders.css";

export const portfolioData = [
  {
    id: "projects",
    title: "Projects",
    subtitle: "Selected work",
    items: [
      {
        id: "rag-chatbot",
        title: "RAG-Based AI Chatbot",
        subtitle: "AI / Backend Developer · Anti-Corruption Commission of Bhutan",
        date: "AUG — NOV 2026",
        description: "A retrieval-augmented assistant that helps investigators find relevant information across investigative documents.",
        image: "/images/project-rag-chatbot-home.png",
        images: [
          "/images/project-rag-chatbot-home.png",
          "/images/project-rag-chatbot-conversation.png"
        ],
        tags: ["Python", "FastAPI", "MongoDB", "Qdrant", "RAG"],
        repoUrl: "https://github.com/12230013/Capstone/tree/main"
      },
      {
        id: "move2fight",
        title: "Move2Fight",
        subtitle: "Motion-controlled game · Academic project",
        date: "FEB — JUN 2024",
        description: "A 3D wrestling game that uses computer vision and body movement for hands-free interaction.",
        image: "/images/project-move2fight-gameplay.png",
        images: [
          "/images/project-move2fight-gameplay.png",
          "/images/project-move2fight-round.png"
        ],
        tags: ["Godot", "Computer Vision", "Deep Learning"],
        repoUrl: "https://gitlab.com/prj3033/move2fight"
      },
      {
        id: "eye-disease-prediction",
        title: "Eye Disease Prediction",
        subtitle: "Machine Learning Developer · Academic project",
        date: "FEB — JUN 2024",
        description: "An image classification project exploring deep learning methods for detecting eye diseases.",
        image: "/images/project-eye-analysis.svg",
        tags: ["Python", "TensorFlow", "EfficientNet", "Computer Vision"],
        repoUrl: "https://gitlab.com/Tenzin_Tshering/devsecops_miniprj1"
      },
      {
        id: "healthcare-appointments",
        title: "Healthcare Appointment System",
        subtitle: "Full-Stack Developer · JDWNRH",
        date: "AUG — NOV 2023",
        description: "A web application designed to make hospital appointment booking more accessible and convenient.",
        image: "/images/project-healthcare-dashboard.png",
        images: [
          "/images/project-healthcare-dashboard.png",
          "/images/project-healthcare-login.png"
        ],
        tags: ["React", "Node.js", "MongoDB", "Docker"],
        repoUrl: "https://gitlab.com/Tenzin_Tshering/healthcare-apppointment-system-devsecops"
      }
    ]
  },
  {
    id: "certificates",
    title: "Certificates",
    subtitle: "Learning & credentials",
    items: [
      {
        id: "google-gen-ai-agents",
        title: "Gen AI Agents: Transform Your Organization",
        subtitle: "Google Cloud",
        date: "NOV 23, 2026",
        description: "Completion badge for Gen AI Agents: Transform Your Organization.",
        image: "/images/certificate-google-gen-ai-agents.png",
        tags: ["Google Cloud", "Generative AI", "AI Agents"],
        liveUrl: "https://www.skills.google/public_profiles/5e0f7fee-9591-454c-8aaf-16a9da35c6cc/badges/29863086",
        repoUrl: null
      },
      {
        id: "google-gen-ai-apps",
        title: "Gen AI Apps: Transform Your Work",
        subtitle: "Google Cloud",
        date: "NOV 15, 2026",
        description: "Completion badge for Gen AI Apps: Transform Your Work.",
        image: "/images/certificate-google-gen-ai-apps.png",
        tags: ["Google Cloud", "Generative AI", "AI Applications"],
        liveUrl: "https://www.skills.google/public_profiles/5e0f7fee-9591-454c-8aaf-16a9da35c6cc/badges/29648193",
        repoUrl: null
      },
      {
        id: "aws-cloud-foundations",
        title: "AWS Academy Graduate — Cloud Foundations — Training Badge",
        subtitle: "Amazon Web Services Training and Certification",
        date: "OCT 26, 2025",
        description: "AWS Academy Cloud Foundations coursework covering cloud concepts and core AWS services.",
        image: "/images/certificate-aws-cloud-foundations.png",
        tags: ["AWS Architecture", "AWS Cloud", "AWS Core Services", "AWS Pricing", "AWS Support"],
        liveUrl: "https://www.credly.com/badges/0deef397-4d63-4f5e-b72b-7e96e2f37e09/public_url",
        repoUrl: null
      },
      {
        id: "cisco-cybersecurity",
        title: "Introduction to Cybersecurity",
        subtitle: "Cisco",
        date: "MAR 30, 2025",
        description: "Introductory cybersecurity credential covering cyber threats, network vulnerabilities, privacy, and threat detection.",
        image: "/images/certificate-cisco-cybersecurity.png",
        tags: ["Cyber Best Practices", "Cybersecurity", "Network Vulnerabilities", "Privacy", "Threat Detection"],
        liveUrl: "https://www.credly.com/badges/af758076-8567-451f-9f98-20a648be1d8b/public_url",
        repoUrl: null
      }
    ]
  },
  {
    id: "awards",
    title: "Awards",
    subtitle: "Highlights & recognition",
    items: [
      {
        id: "bhutan-baccalaureate",
        title: "Bhutan Baccalaureate Diploma",
        subtitle: "The Royal Academy · Druk Gyalpo's Institute",
        date: "JUN 04, 2023",
        description: "Graduated from The Royal Academy and received the Bhutan Baccalaureate Diploma.",
        image: "/images/award-bhutan-baccalaureate-2023.png",
        tags: ["Education", "Bhutan", "Baccalaureate"],
        liveUrl: null,
        repoUrl: null
      },
      {
        id: "earth-prize-green-hands",
        title: "The Earth Prize 2022 — Green Hands",
        subtitle: "The Earth Foundation · The Royal Academy",
        date: "MAY 2022",
        description: "Participation certificate for the Green Hands project and its contribution to environmental sustainability.",
        image: "/images/award-earth-prize-2022.png",
        tags: ["Sustainability", "Innovation", "Teamwork"],
        liveUrl: null,
        repoUrl: null
      },
      {
        id: "coronation-marathon",
        title: "Bhutan Coronation Marathon",
        subtitle: "Bhutan Amateur Athletics Federation · Dzongkhag Sports Association Paro",
        date: "JUN 18, 2022",
        description: "Completed the 15th edition of the Bhutan Coronation Marathon.",
        image: "/images/award-coronation-marathon-2022.jpg",
        tags: ["Running", "Endurance", "Bhutan"],
        liveUrl: null,
        repoUrl: null
      },
      {
        id: "paro-youth-league",
        title: "Winner — Paro U-18 Boys Youth League",
        subtitle: "Bhutan Football Federation",
        date: "2019",
        description: "Recognized as winner of the Paro U-18 Boys Youth League.",
        image: "/images/award-paro-u18-2019.jpg",
        tags: ["Football", "Teamwork", "Bhutan"],
        liveUrl: null,
        repoUrl: null
      },
      {
        id: "kuengao-test",
        title: "Certificate of Advancement Test — Kuengao",
        subtitle: "Dzongkhag Scouts Association · Paro",
        date: "DEC 21–25, 2019",
        description: "Completed the Kuengao Test at the 2nd Dzongkhag Nazhoen Kuengao Test Camp in Chhukha.",
        image: "/images/award-kuengao-test-2019.jpg",
        tags: ["Scouts", "Leadership", "Resilience"],
        liveUrl: null,
        repoUrl: null
      }
    ]
  }
];

const previewVariants = {
  rest: index => ({
    x: index * 2 - 2,
    y: 18 + index * 2,
    rotate: (index - 1) * 2,
    scale: 0.94,
    opacity: 0.68,
    zIndex: index === 1 ? 20 : 10
  }),
  hover: index => ({
    x: [-92, 0, 92][index],
    y: -38,
    rotate: [-8, 0, 8][index],
    scale: 1,
    opacity: 1,
    zIndex: index === 1 ? 20 : 10,
    transition: { type: "spring", stiffness: 260, damping: 18 }
  })
};

function Thumbnail({ item, category, index, className = "" }) {
  const imageFit = category.id === "projects" ? "object-cover" : "object-contain";

  return (
    <div className={`pf-thumbnail ${className}`}>
      <div className="pf-thumbnail-placeholder" data-category={category.id}>
        <span>{category.title.slice(0, -1).toUpperCase()}</span>
        <strong>0{index + 1}</strong>
        <small>{item.tags.slice(0, 2).join(" · ")}</small>
      </div>
      <img
        className={`absolute inset-0 h-full w-full ${imageFit}`}
        src={item.image}
        alt={`${item.title} preview`}
        onError={event => {
          event.currentTarget.style.opacity = "0";
        }}
      />
    </div>
  );
}

function FolderCard({ category, index, onOpen }) {
  const [active, setActive] = useState(false);
  const handleKeyDown = event => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(category);
    }
  };

  return (
    <motion.div
      className="pf-folder-card relative mx-auto h-[280px] w-full max-w-[390px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      initial="rest"
      animate={active ? "hover" : "rest"}
      tabIndex={0}
      role="button"
      aria-label={`Open ${category.title} gallery, ${category.items.length} items`}
      onClick={() => onOpen(category)}
      onKeyDown={handleKeyDown}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(false);
      }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      whileTap={{ scale: 0.985 }}
    >
      <div className="pf-folder-back absolute inset-x-0 bottom-0 top-7 z-0 rounded-2xl border border-white/10 bg-[#161b22]" />
      <motion.div
        className="pf-preview-stack absolute inset-0"
        variants={{ rest: { zIndex: 10 }, hover: { zIndex: 30 } }}
      >
        {category.items.slice(0, 3).map((item, previewIndex) => (
          <motion.button
            type="button"
            key={item.id}
            className="pf-preview-card cursor-pointer will-change-transform"
            custom={previewIndex}
            variants={previewVariants}
            whileHover={{
              y: -58,
              scale: 1.08,
              rotate: 0,
              zIndex: 40,
              opacity: 1,
              borderColor: "rgba(255,255,255,0.6)",
              boxShadow: "0 18px 42px rgba(0,0,0,0.55)",
              transition: { type: "spring", stiffness: 300, damping: 17 }
            }}
            aria-label={`Open ${item.title} in ${category.title}`}
            onClick={event => {
              event.stopPropagation();
              onOpen(category, item.id);
            }}
          >
            <Thumbnail item={item} category={category} index={previewIndex} className="h-full w-full" />
          </motion.button>
        ))}
      </motion.div>
      <motion.div
        className="pf-folder-cover absolute inset-x-0 bottom-0 top-8 z-20 rounded-2xl border border-white/15 bg-white/[0.06] p-6 text-left backdrop-blur-md"
        style={{
          transformOrigin: "bottom",
          perspective: 800,
          pointerEvents: active ? "none" : "auto"
        }}
        variants={{
          rest: { rotateX: 0, y: 0 },
          hover: {
            rotateX: -14,
            y: -2,
            transition: { type: "spring", stiffness: 220, damping: 19 }
          }
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
              0{index + 1} / COLLECTION
            </p>
            <h3 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {category.title}
            </h3>
            <p className="mt-2 text-sm text-white/55">{category.subtitle}</p>
          </div>
          <button
            type="button"
            className="pf-folder-more rounded-full border border-white/15 bg-black/20 px-3 py-1 font-mono text-xs tracking-[0.2em] text-white/75 transition hover:border-white/40 hover:text-white"
            style={{ pointerEvents: "auto" }}
            aria-label={`Open ${category.title} gallery`}
            onClick={event => {
              event.stopPropagation();
              onOpen(category);
            }}
            onKeyDown={event => event.stopPropagation()}
          >
            •••
          </button>
        </div>
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-white/10 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
            Open collection
          </span>
          <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-xs text-white/80">
            {String(category.items.length).padStart(2, "0")} ITEMS
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GalleryItem({ item, category, index, itemRef, isFocused }) {
  const isProject = category.id === "projects";
  const repoLabel = item.repoUrl?.includes("gitlab.com") ? "GitLab" : "GitHub";
  const images = item.images?.length ? item.images : [item.image];

  return (
    <motion.article
      ref={itemRef}
      tabIndex={-1}
      className={`overflow-hidden rounded-xl border bg-white/[0.035] ${
        isFocused ? "border-white/40 ring-1 ring-white/20" : "border-white/10"
      }`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.045, 0.18) }}
    >
      <div className={`grid h-44 ${images.length > 1 ? "grid-cols-2 gap-1" : "grid-cols-1"}`}>
        {images.map((image, imageIndex) => (
          <Thumbnail
            key={image}
            item={{ ...item, image }}
            category={category}
            index={imageIndex}
            className="h-44 w-full"
          />
        ))}
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium leading-snug text-white">{item.title}</h3>
          <span className="shrink-0 font-mono text-[10px] tracking-wider text-white/45">{item.date}</span>
        </div>
        <p className="text-xs leading-relaxed text-white/50">{item.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map(tag => (
            <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/55">
              {tag}
            </span>
          ))}
        </div>
        {(isProject || category.id === "certificates") && (
          <div className="mt-5 flex flex-wrap gap-2">
            {isProject ? (
              item.repoUrl ? (
                <a className="pf-gallery-action" href={item.repoUrl} target="_blank" rel="noreferrer">
                  {repoLabel} ↗
                </a>
              ) : (
                <span className="pf-gallery-action pf-gallery-action-muted">Add repository link</span>
              )
            ) : item.liveUrl ? (
              <a className="pf-gallery-action" href={item.liveUrl} target="_blank" rel="noreferrer">
                View Credential ↗
              </a>
            ) : (
              <span className="pf-gallery-action pf-gallery-action-muted">Add credential link</span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function GalleryModal({ category, onClose, focusedItemId }) {
  const focusedItemRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = event => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  useEffect(() => {
    if (!focusedItemId || !focusedItemRef.current) return undefined;
    const frame = window.requestAnimationFrame(() => {
      focusedItemRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      focusedItemRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [category, focusedItemId]);

  return createPortal(
    <motion.div
      className="pf-modal-backdrop fixed inset-0 z-[1200] flex items-center justify-center bg-[#0d1117]/90 p-3 backdrop-blur-md sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-gallery-title"
        className="w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]/95 shadow-2xl shadow-black/50"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        onMouseDown={event => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-6 border-b border-white/10 px-5 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
              {category.subtitle} · {String(category.items.length).padStart(2, "0")} ITEMS
            </p>
            <h2 id="portfolio-gallery-title" className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {category.title}
            </h2>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-2xl text-white/70 transition hover:bg-white/10 hover:text-white"
            aria-label="Close gallery"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="max-h-[calc(88vh-92px)] overflow-y-auto p-4 sm:p-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item, index) => (
              <GalleryItem
                key={item.id}
                item={item}
                category={category}
                index={index}
                itemRef={item.id === focusedItemId ? focusedItemRef : undefined}
                isFocused={item.id === focusedItemId}
              />
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>,
    document.body
  );
}

export default function PortfolioFoldersSection() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [focusedItemId, setFocusedItemId] = useState(null);
  const openGallery = useCallback((category, itemId = null) => {
    setActiveCategory(category);
    setFocusedItemId(itemId);
  }, []);
  const closeGallery = useCallback(() => {
    setActiveCategory(null);
    setFocusedItemId(null);
  }, []);

  return (
    <section
      id="portfolio-folders"
      className="pf-section relative isolate overflow-hidden bg-[#0a0d12] px-5 py-24 text-white sm:px-8 lg:px-[9%] lg:py-32"
    >
      <div className="pf-contours absolute inset-0 -z-10" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-7 border-b border-white/10 pb-7 sm:flex-row sm:items-end lg:mb-20">
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              A curated archive · 2023—2026
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
              Work, learning <span className="text-white/40">& recognition.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Browse projects, certifications, and milestones from my computer science journey.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {portfolioData.map((category, index) => (
            <FolderCard
              key={category.id}
              category={category}
              index={index}
              onOpen={openGallery}
            />
          ))}
        </div>
      </div>
      <div
        className="pointer-events-none absolute -bottom-[0.16em] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap font-black leading-none tracking-[-0.08em] text-transparent opacity-90"
        style={{
          fontSize: "clamp(5rem, 19vw, 18rem)",
          WebkitTextStroke: "1px rgba(255,255,255,0.07)"
        }}
        aria-hidden="true"
      >
        PORTFOLIO
      </div>
      <AnimatePresence>
        {activeCategory && (
          <GalleryModal
            key={activeCategory.id}
            category={activeCategory}
            onClose={closeGallery}
            focusedItemId={focusedItemId}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
