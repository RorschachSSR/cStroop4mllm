/* ==========================================================================
   cStroop4mllm — Lightweight Interactive Controls
   Handles tabbed galleries, dual PDF reader switching, figure lightbox,
   BibTeX clipboard copy, and scrollspy navigation.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Generic Tab Groups (Rating Showcase & Appendix Deep-Dive Gallery)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-tab-group]").forEach(function (group) {
    var buttons = group.querySelectorAll("[data-tab-target]");
    var panels = group.querySelectorAll("[data-tab-panel]");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab-target");

        buttons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", isActive ? "true" : "false");
        });

        panels.forEach(function (p) {
          p.classList.toggle("active", p.getAttribute("data-tab-panel") === target);
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     2. Online Dual PDF Reader Switcher (Appendix <-> Main Paper)
     ------------------------------------------------------------------------ */
  var PDF_DOCS = {
    appendix: {
      src: "assets/pdfs/appendix.pdf#view=FitH",
      href: "assets/pdfs/appendix.pdf",
      download: "cStroop4mllm_AAAI2027_Appendix.pdf",
      title: "Supplementary Material / Appendix (21 pages)"
    },
    main: {
      src: "assets/pdfs/main.pdf#view=FitH",
      href: "assets/pdfs/main.pdf",
      download: "cStroop4mllm_AAAI2027_MainPaper.pdf",
      title: "Main Paper — AAAI 2027 (9 pages)"
    }
  };

  var pdfFrame = document.getElementById("pdf-viewer-frame");
  var pdfOpenLink = document.getElementById("pdf-open-link");
  var pdfDownloadLink = document.getElementById("pdf-download-link");
  var readerTabs = document.querySelectorAll("[data-pdf-doc]");

  function selectPdfDoc(docKey) {
    var info = PDF_DOCS[docKey];
    if (!info || !pdfFrame) return;

    if (pdfFrame.getAttribute("data-current") !== docKey) {
      pdfFrame.src = info.src;
      pdfFrame.title = info.title;
      pdfFrame.setAttribute("data-current", docKey);
    }

    if (pdfOpenLink) {
      pdfOpenLink.href = info.href;
    }
    if (pdfDownloadLink) {
      pdfDownloadLink.href = info.href;
      pdfDownloadLink.setAttribute("download", info.download);
    }

    readerTabs.forEach(function (tab) {
      var isActive = tab.getAttribute("data-pdf-doc") === docKey;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  readerTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectPdfDoc(tab.getAttribute("data-pdf-doc"));
    });
  });

  document.querySelectorAll("[data-open-reader]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var docKey = trigger.getAttribute("data-open-reader");
      selectPdfDoc(docKey);
    });
  });

  /* ------------------------------------------------------------------------
     3. Figure Lightbox Modal (click any figure to inspect full resolution)
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById("figure-lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbTitle = document.getElementById("lightbox-title");
  var lbCaption = document.getElementById("lightbox-caption");
  var lbClose = document.getElementById("lightbox-close");

  function openLightbox(imgEl, captionText, titleText) {
    if (!lightbox || !lbImg) return;
    lbImg.src = imgEl.getAttribute("src");
    lbImg.alt = imgEl.getAttribute("alt") || "";
    lbTitle.textContent = titleText || "Figure Preview";
    lbCaption.textContent = captionText || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".figure-card").forEach(function (card) {
    var stage = card.querySelector(".figure-stage");
    var img = stage ? stage.querySelector("img") : null;
    var cap = card.querySelector(".figure-caption");
    if (!stage || !img) return;

    stage.setAttribute("tabindex", "0");
    stage.setAttribute("role", "button");
    stage.setAttribute("aria-label", "Enlarge figure: " + (img.alt || "Figure"));

    function handleOpen() {
      var strongEl = cap ? cap.querySelector("strong") : null;
      var titleText = strongEl ? strongEl.textContent.trim() : img.alt;
      var capText = cap ? cap.textContent.trim() : "";
      openLightbox(img, capText, titleText);
    }

    stage.addEventListener("click", handleOpen);
    stage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOpen();
      }
    });
  });

  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     4. BibTeX One-Click Copy
     ------------------------------------------------------------------------ */
  var copyBtn = document.getElementById("copy-bibtex-btn");
  var bibtexEl = document.getElementById("bibtex-content");

  if (copyBtn && bibtexEl) {
    copyBtn.addEventListener("click", function () {
      var text = bibtexEl.textContent.trim();
      function showSuccess() {
        var orig = copyBtn.getAttribute("data-orig-label") || copyBtn.textContent;
        copyBtn.setAttribute("data-orig-label", orig);
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("copied");
        window.setTimeout(function () {
          copyBtn.textContent = orig;
          copyBtn.classList.remove("copied");
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showSuccess).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showSuccess();
        } finally {
          document.body.removeChild(ta);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Scrollspy for Sticky Top Navigation
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a[href^='#']")
  );
  var sections = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            navLinks.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -68% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
})();
