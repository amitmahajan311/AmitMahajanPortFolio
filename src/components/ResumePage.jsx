import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { buildResumePdf, generateResumePdf } from "../generateResumePdf";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export default function ResumePage() {
  const [pdfBytes, setPdfBytes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewerWidth, setViewerWidth] = useState(0);
  const viewerRef = useRef(null);
  const handledDownload = useRef(false);

  // Build the resume once; the same bytes are shown inline and used for "Open in new tab"
  useEffect(() => {
    document.title = "Resume | Amit Mahajan";
    let cancelled = false;

    buildResumePdf()
      .then((doc) => {
        if (!cancelled) setPdfBytes(doc.output("arraybuffer"));
      })
      .catch((err) => {
        console.error("Resume preview failed:", err);
        if (!cancelled) setError("The resume preview could not be rendered. You can still download the PDF.");
      });

    // ?download=true from the chatbot link saves the file once
    const params = new URLSearchParams(window.location.search);
    if (params.get("download") === "true" && !handledDownload.current) {
      handledDownload.current = true;
      window.history.replaceState({}, document.title, window.location.pathname);
      generateResumePdf("download").catch((err) => console.error(err));
    }

    return () => {
      cancelled = true;
    };
  }, []);

  // Track the viewer width so pages resize with the screen (phones, rotation, window resize)
  useEffect(() => {
    if (!pdfBytes || !viewerRef.current) return;
    const el = viewerRef.current;
    const update = () => setViewerWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);

    // Show which page is in view as the viewer scrolls
    const onScroll = () => {
      const pages = [...el.querySelectorAll(".resume-page")];
      if (!pages.length) return;
      const mid = el.getBoundingClientRect().top + el.clientHeight / 2;
      let index = 0;
      pages.forEach((p, i) => {
        if (p.getBoundingClientRect().top <= mid) index = i;
      });
      setCurrentPage(index + 1);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [pdfBytes]);

  // Draw each page inside the viewer. Links in the PDF become real links that open in a new tab.
  useEffect(() => {
    if (!pdfBytes || !viewerRef.current || viewerWidth <= 0) return;
    let cancelled = false;
    const container = viewerRef.current;
    container.innerHTML = "";

    (async () => {
      try {
        const pdf = await pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
        if (cancelled) return;
        setPageCount(pdf.numPages);
        const width = Math.min(viewerWidth - 32, 860);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          if (cancelled) return;

          const base = page.getViewport({ scale: 1 });
          const cssScale = width / base.width;
          const cssViewport = page.getViewport({ scale: cssScale });
          const renderViewport = page.getViewport({ scale: cssScale * dpr });

          const wrap = document.createElement("div");
          wrap.className = "resume-page";
          wrap.style.width = `${cssViewport.width}px`;
          wrap.style.height = `${cssViewport.height}px`;

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${cssViewport.width}px`;
          canvas.style.height = `${cssViewport.height}px`;
          wrap.appendChild(canvas);
          container.appendChild(wrap);

          await page.render({ canvasContext: canvas.getContext("2d"), viewport: renderViewport }).promise;

          // Link annotations from the PDF, placed over the page as new-tab links
          const annotations = await page.getAnnotations();
          for (const a of annotations) {
            if (a.subtype !== "Link" || !a.url) continue;
            const [x1, y1, x2, y2] = cssViewport.convertToViewportRectangle(a.rect);
            const link = document.createElement("a");
            link.href = a.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", `Open ${a.url} in a new tab`);
            link.className = "resume-link-hit";
            link.style.left = `${Math.min(x1, x2)}px`;
            link.style.top = `${Math.min(y1, y2)}px`;
            link.style.width = `${Math.abs(x2 - x1)}px`;
            link.style.height = `${Math.abs(y2 - y1)}px`;
            wrap.appendChild(link);
          }
        }
      } catch (err) {
        console.error("Resume render failed:", err);
        if (!cancelled) setError("The resume preview could not be rendered. You can still download the PDF.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pdfBytes, viewerWidth]);

  const openInNewTab = () => {
    if (!pdfBytes) return;
    const url = URL.createObjectURL(new Blob([pdfBytes], { type: "application/pdf" }));
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      await generateResumePdf("download");
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      setError("Something went wrong while creating the PDF. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Download-ready resume.</h2>
          </div>
          <p>
            The preview below is the exact file you download. Both are generated from the same portfolio data,
            so the layout and content always match.
          </p>
        </div>

        <div className="resume-actions reveal-on-scroll">
          <button className="btn btn-accent" onClick={handleDownload} disabled={busy}>
            {busy ? "Generating PDF…" : "Download PDF ↓"}
          </button>
          <button className="btn btn-ghost" onClick={openInNewTab} disabled={!pdfBytes}>
            Open in new tab ↗
          </button>
          <Link to="/" className="btn btn-ghost">Back home</Link>
        </div>

        {error && <div className="notice" role="alert" style={{ marginTop: 16 }}>{error}</div>}

        {!pdfBytes && !error && <div className="resume-frame resume-loading">Preparing resume…</div>}

        {pdfBytes && (
          <div className="resume-shell">
            <div className="resume-viewer-bar">
              <span>Amit_Mahajan_Resume.pdf</span>
              <span>{pageCount ? `Page ${currentPage} of ${pageCount}` : "Loading…"}</span>
            </div>
            <div className="resume-viewer" ref={viewerRef} aria-label="Resume preview" />
          </div>
        )}
      </div>
    </section>
  );
}
