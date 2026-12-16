(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const toastEl = document.getElementById("toast");

  // 1. Theme persistence
  const savedTheme = localStorage.getItem("am-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("am-portfolio-theme", next);
  });

  // 2. Mobile drawer
  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileDrawer.hasAttribute("hidden");
    if (isHidden) {
      mobileDrawer.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.removeAttribute("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.setAttribute("hidden", "");
    }, 2800);
  }

  // 4. Copy email buttons
  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        showToast(`Email: ${value}`);
      }
    });
  });

  // 5. Project category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(" ");
        if (filter === "all" || cats.includes(filter)) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // 6. Japanese JLPT N5 interactive phrase cycler
  const jpPhrases = [
    {
      kanji: "改善 • こんにちは、アクシャタです。",
      meaning: "Kaizen (Continuous Improvement) • “Hello, I am Akshata.”",
    },
    {
      kanji: "七転び八起き (Nanakorobi Yaoki)",
      meaning: "“Fall seven times, stand up eight.” — Resilience in engineering & chess.",
    },
    {
      kanji: "一期一会 (Ichigo Ichie)",
      meaning: "“Every encounter is a once-in-a-lifetime opportunity to deliver value.”",
    },
    {
      kanji: "よろしくお願いいたします。",
      meaning: "Yoroshiku Onegaishimasu — “I look forward to working with your team.”",
    },
  ];

  let jpIdx = 0;
  const jpPhraseDisplay = document.getElementById("jpPhraseDisplay");
  const jpCycleBtn = document.getElementById("jpCycleBtn");

  jpCycleBtn?.addEventListener("click", () => {
    jpIdx = (jpIdx + 1) % jpPhrases.length;
    const item = jpPhrases[jpIdx];
    if (jpPhraseDisplay) {
      jpPhraseDisplay.innerHTML = `
        <span class="jp-kanji">${item.kanji}</span>
        <span class="jp-meaning">${item.meaning}</span>
      `;
    }
  });

  // 7. Certificate Lightbox Modal
  const certsData = {
    "te-ai-cup": {
      issuer: "TE Connectivity • AUT Speyer (16 Jul 2026)",
      title: "Best Deployment Opportunities — TE AI Cup 2026",
      img: "assets/certs/cert-te-ai-cup.jpg",
      pdf: "assets/docs/TE_Connectivity_AI_Cup_2026.pdf",
      desc: "Recognized for AI-Powered Generator with Dynamic Ishikawa & 5-Why Analysis_02 (PCCoE, Pune).",
    },
    copyright: {
      issuer: "Copyright Office, Government of India",
      title: "Registered Copyright — Smart Assistant For Plant Care",
      img: "assets/certs/cert-copyright.jpg",
      pdf: "assets/docs/CEP_Copyright_Certificate.pdf",
      desc: "Certificate No. LD-20250169618 | Application No. 4333/2025-CO/L | Registered 01 August 2025.",
    },
    "nptel-ds": {
      issuer: "IIT Kanpur • NPTEL Online Certification (MoE, Govt. of India)",
      title: "Distributed Systems — Elite + Silver (79%)",
      img: "assets/certs/cert-nptel-ds.jpg",
      pdf: "assets/docs/NPTEL_Distributed_Systems.pdf",
      desc: "Assignments: 24.58/25 | Proctored Exam: 54/75 | Roll No: NPTEL26CS115S466203983 (Jul–Sep 2026).",
    },
    ijarsct: {
      issuer: "IJARSCT • International Peer-Reviewed Journal",
      title: "Publication: Virtual Mouse Using Hand Gestures",
      img: "assets/certs/cert-ijarsct.jpg",
      pdf: "assets/docs/IJARSCT_Publication_Certificate.pdf",
      desc: "Vol. 4, Issue 1, Jan 2024 | Crossref DOI: 10.48175/568 | ISSN: 2581-9429 | Impact Factor: 7.53.",
    },
    "aicte-aiml": {
      issuer: "AICTE • EduSkills • Supported by Google for Developers",
      title: "10-Week AI-ML Virtual Internship",
      img: "assets/certs/cert-aicte-aiml.jpg",
      pdf: "assets/docs/AICTE_Google_AIML_Internship.pdf",
      desc: "Completed April – June 2025 | Certificate ID: 097c0629f07bd49cd0993940df7b888e.",
    },
    "udemy-java": {
      issuer: "Udemy • 76 Total Hours",
      title: "Java In-Depth: Become a Complete Java Engineer!",
      img: "assets/certs/cert-udemy-java.jpg",
      pdf: "assets/docs/Udemy_Java_In_Depth.pdf",
      desc: "Completed April 14, 2025 | Certificate ID: UC-a624a94a-d5eb-4d8b-9a94-97a3d005f840.",
    },
    "udemy-aws": {
      issuer: "Udemy • 39 Total Hours",
      title: "AWS For Everyone",
      img: "assets/certs/cert-udemy-aws.jpg",
      pdf: "assets/docs/Udemy_AWS_For_Everyone.pdf",
      desc: "Completed April 12, 2026 | Instructor: Ashish Prajapati | ID: UC-b0f6ce91-51d2-40cd-bca3-2aed664fa1d6.",
    },
    acmw: {
      issuer: "PCCoE Dept. of Computer Engineering • ACM-W Student Chapter",
      title: "Recognition of Service — Technical Head (2025–2026)",
      img: "assets/certs/cert-acmw.jpg",
      pdf: "assets/docs/PCCOE_ACMW_Service_Recognition.pdf",
      desc: "Awarded in recognition of dedicated service and leadership as Technical Head of the PCCoE ACM-W Student Chapter.",
    },
    chess: {
      issuer: "IEDSSA Maharashtra State • D-1 Zonal Sports Meet (2023–2024)",
      title: "Certificate of Merit — Winner, Girls Tournament Chess",
      img: "assets/certs/cert-chess.jpg",
      pdf: "assets/docs/IEDSSA_Zonal_Chess_Winner.pdf",
      desc: "Certificate No. IEDSSAZT2324-2907 | Pimpri-Chinchwad Polytechnic, Nigdi, Pune.",
    },
  };

  const modal = document.getElementById("certModal");
  const modalIssuer = document.getElementById("modalIssuer");
  const modalTitle = document.getElementById("modalTitle");
  const modalImg = document.getElementById("modalImg");
  const modalDesc = document.getElementById("modalDesc");
  const modalPdfLink = document.getElementById("modalPdfLink");
  const modalClose = document.getElementById("modalClose");

  function openCertModal(key) {
    const data = certsData[key];
    if (!data || !modal) return;
    modalIssuer.textContent = data.issuer;
    modalTitle.textContent = data.title;
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalDesc.textContent = data.desc;
    modalPdfLink.href = data.pdf;
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeCertModal() {
    if (!modal) return;
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-cert]").forEach((el) => {
    el.addEventListener("click", () => openCertModal(el.getAttribute("data-cert")));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCertModal(el.getAttribute("data-cert"));
      }
    });
  });

  modalClose?.addEventListener("click", closeCertModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeCertModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
      closeCertModal();
    }
  });

  // 8. Contact Form -> mailto composer
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "Visitor";
    const subject = document.getElementById("senderSubject")?.value.trim() || "Hello from your Portfolio";
    const message = document.getElementById("senderMessage")?.value.trim() || "";
    const mailtoBody = `Hi Akshata,\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoUrl = `mailto:akshatam2511@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoUrl;
    showToast("Opening your email client...");
  });

  // 9. Scroll reveal observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 10. Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener(
    "scroll",
    () => {
      let currentId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute("id") || "";
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );
})();
