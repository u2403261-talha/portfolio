import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Info, Loader2 } from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import { personalInfo } from '../data/personal';
import { Reveal } from './Reveal';
import { Eyebrow, LineReveal, PillButton } from './UIPrimitives';

interface PdfPageCanvasProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
}

function PdfPageCanvas({ pdf, pageNumber }: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function renderPage() {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Render at 2x scale for crisp typography across standard and Retina screens
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderScale = Math.max(2, dpr * 1.5);
        const viewport = page.getViewport({ scale: renderScale });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });

        await renderTask.promise;
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          // Non-fatal render interruption during unmount
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${personalInfo.name} Resume — Page ${pageNumber}`}
      className="block h-auto w-full rounded-[0.75rem] bg-white shadow-sm ring-1 ring-[#e6e5e2]"
    />
  );
}

export function Resume() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadPreview, setShouldLoadPreview] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'checking' | 'available' | 'missing' | 'error'>(
    'idle'
  );
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadPreview) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadPreview(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadPreview(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadPreview]);

  useEffect(() => {
    if (!shouldLoadPreview) return;

    let active = true;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    setPdfStatus('checking');

    async function loadResumePdf() {
      try {
        const response = await fetch(personalInfo.resumePath);
        const contentType = response.headers.get('content-type') ?? '';
        if (!active) return;

        if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
          setPdfStatus('missing');
          return;
        }

        const [buffer, pdfjsLib, workerModule] = await Promise.all([
          response.arrayBuffer(),
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ]);
        if (!active) return;

        pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;

        loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        const doc = await loadingTask.promise;
        if (!active) {
          void loadingTask.destroy();
          return;
        }

        setPdfDoc(doc);
        setPageCount(doc.numPages);
        setPdfStatus('available');
      } catch {
        if (active) setPdfStatus('error');
      }
    }

    loadResumePdf();

    return () => {
      active = false;
      void loadingTask?.destroy();
    };
  }, [shouldLoadPreview]);

  const handleUnavailableClick = (actionLabel: string) => {
    setPlaceholderNotice(
      `Cannot ${actionLabel.toLowerCase()} yet — place your PDF file at public${personalInfo.resumePath} to activate this action.`
    );
  };

  const isDownloadable = pdfStatus !== 'missing';

  return (
    <section
      ref={sectionRef}
      id="resume"
      aria-labelledby="resume-heading"
      className="bg-[#ffffff]"
    >
      <div className="shell px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow dotAccent>Curriculum Vitae</Eyebrow>
            <LineReveal
              id="resume-heading"
              lines={['My Resume']}
              delay={0.08}
              className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-5xl"
            />
            <p className="mt-3 max-w-xl text-base text-[#111111]/60">
              Explore my technical background, education, skills and projects in more detail.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isDownloadable ? (
              <>
                <PillButton
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="dark"
                  withArrow
                  arrow="up-right"
                >
                  Open Resume
                </PillButton>

                <a
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeFileName}
                  className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full border border-[#e6e5e2] bg-[#f1f0ee] px-6 py-3 text-sm font-medium text-[#111111] transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.03] hover:bg-[#e3e2df]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </>
            ) : (
              <>
                <PillButton
                  variant="dark"
                  withArrow
                  arrow="up-right"
                  onClick={() => handleUnavailableClick('Open resume')}
                >
                  Open Resume
                </PillButton>

                <button
                  type="button"
                  onClick={() => handleUnavailableClick('Download resume')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full border border-[#e6e5e2] bg-[#f1f0ee] px-6 py-3 text-sm font-medium text-[#111111] transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.03] hover:bg-[#e3e2df]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </>
            )}
          </div>
        </div>

        {placeholderNotice && pdfStatus === 'missing' && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-[1.25rem] border border-[#e6e5e2] bg-[#f1f0ee] px-5 py-4 text-sm text-[#111111]/80"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#b15f2c]" aria-hidden="true" />
            <p>{placeholderNotice}</p>
          </div>
        )}

        <Reveal delay={0.08} className="mt-10">
          <div className="overflow-hidden rounded-[2rem] border border-[#e6e5e2] bg-[#f1f0ee]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e5e2] bg-white px-6 py-4 text-xs text-[#111111]/55">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[#b15f2c]" aria-hidden="true" />
                <span className="font-mono font-medium text-[#111111]">
                  {personalInfo.resumeFileName}
                </span>
              </div>
              <span className="uppercase tracking-[0.04em] tabular-nums">
                {pdfStatus === 'available'
                  ? `${pageCount} ${pageCount === 1 ? 'Page' : 'Pages'} · PDF Preview`
                  : pdfStatus === 'idle' || pdfStatus === 'checking'
                    ? 'Loading preview'
                    : pdfStatus === 'error'
                      ? 'Direct view available'
                      : 'Awaiting PDF upload'}
              </span>
            </div>

            {pdfStatus === 'available' && pdfDoc ? (
              <div className="p-4 sm:p-8">
                <div className="mx-auto flex max-w-[820px] flex-col gap-6">
                  {Array.from({ length: pageCount }, (_, idx) => (
                    <PdfPageCanvas key={idx + 1} pdf={pdfDoc} pageNumber={idx + 1} />
                  ))}
                </div>
              </div>
            ) : pdfStatus === 'idle' || pdfStatus === 'checking' ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center gap-3 px-6 py-16 text-center">
                <Loader2
                  className="h-6 w-6 animate-spin text-[#b15f2c]"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#111111]/60">Rendering resume preview…</p>
              </div>
            ) : pdfStatus === 'error' ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-14 text-center">
                <p className="text-sm font-medium text-[#111111]">
                  Preview could not be rendered inline.
                </p>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#111111]/60">
                  Use the buttons above to open or download {personalInfo.resumeFileName} directly.
                </p>
              </div>
            ) : (
              <div className="flex min-h-[340px] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[420px]">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#0a0a0a] text-[#cf8047]">
                  <FileText className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[#111111]">
                  Resume PDF Placeholder
                </h3>

                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#111111]/60">
                  The PDF preview, direct open button, and download action are ready and will
                  activate automatically once you place your PDF at the path below.
                </p>

                <code className="mt-5 rounded-full border border-[#e6e5e2] bg-white px-4 py-2 font-mono text-xs text-[#111111]">
                  public{personalInfo.resumePath}
                </code>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
