import { useState, useEffect, useCallback, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { ChevronLeftIcon, ChevronRightIcon, MinusIcon, PlusIcon } from './ui/Icons';

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerProps {
  file: string;
  pageNumber?: number;
}

export default function PdfViewer({ file, pageNumber }: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [pageInput, setPageInput] = useState<string>('1');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  // Scroll to page when pageNumber prop changes
  useEffect(() => {
    if (pageNumber && pageNumber > 0 && pageNumber <= numPages) {
      scrollToPage(pageNumber);
    }
  }, [pageNumber, numPages]);

  // Update page input when current page changes
  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  // Track scroll position to update current page
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      // Find which page is most visible
      let maxVisiblePage = 1;
      let maxVisibleArea = 0;

      for (let i = 1; i <= numPages; i++) {
        const pageEl = pageRefs.current.get(i);
        if (pageEl) {
          const rect = pageEl.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          const visibleTop = Math.max(rect.top, containerRect.top);
          const visibleBottom = Math.min(rect.bottom, containerRect.bottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);
          
          if (visibleHeight > maxVisibleArea) {
            maxVisibleArea = visibleHeight;
            maxVisiblePage = i;
          }
        }
      }

      if (maxVisiblePage !== currentPage) {
        setCurrentPage(maxVisiblePage);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [numPages, currentPage]);

  const scrollToPage = (page: number) => {
    const pageEl = pageRefs.current.get(page);
    if (pageEl && scrollContainerRef.current) {
      pageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentPage(page);
    }
  };

  const goToPrevPage = useCallback(() => {
    const newPage = Math.max(currentPage - 1, 1);
    scrollToPage(newPage);
  }, [currentPage]);

  const goToNextPage = useCallback(() => {
    const newPage = Math.min(currentPage + 1, numPages || 1);
    scrollToPage(newPage);
  }, [currentPage, numPages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToPrevPage();
      if (e.key === 'ArrowRight') goToNextPage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToPrevPage, goToNextPage]);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
    if (pageNumber && pageNumber > 0 && pageNumber <= numPages) {
      setTimeout(() => scrollToPage(pageNumber), 100);
    }
  }, [pageNumber]);

  const onDocumentLoadError = useCallback((error: Error) => {
    setError(error.message);
    setLoading(false);
  }, []);

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3.0));
  };

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageInput(e.target.value);
  };

  const handlePageInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const page = parseInt(pageInput, 10);
      if (!isNaN(page) && page >= 1 && page <= numPages) {
        scrollToPage(page);
      } else {
        setPageInput(String(currentPage));
      }
    }
  };

  const handlePageInputBlur = () => {
    const page = parseInt(pageInput, 10);
    if (!isNaN(page) && page >= 1 && page <= numPages) {
      scrollToPage(page);
    } else {
      setPageInput(String(currentPage));
    }
  };

  const setPageRef = (pageNumber: number) => (el: HTMLDivElement | null) => {
    if (el) {
      pageRefs.current.set(pageNumber, el);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-100">
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          {error && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-red-500 text-lg font-medium">Error loading PDF</p>
                <p className="text-red-400 text-sm mt-2">{error}</p>
              </div>
            </div>
          )}

          {loading && !error && (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-300 border-t-slate-500 mx-auto"></div>
                <p className="text-slate-400 text-sm mt-3">Loading...</p>
              </div>
            </div>
          )}

          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading=""
            error=""
          >
            {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
              <div
                key={pageNum}
                ref={setPageRef(pageNum)}
                className="flex justify-center"
              >
                <Page
                  pageNumber={pageNum}
                  scale={scale}
                  className="shadow-sm mb-1"
                  renderTextLayer={true}
                  renderAnnotationLayer={true}
                />
              </div>
            ))}
          </Document>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 p-2 bg-slate-50/80 backdrop-blur border-t border-slate-200">
        <div className="flex items-center gap-1">
          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:bg-transparent"
            title="Previous Page (←)"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1 px-1">
            <input
              type="text"
              value={pageInput}
              onChange={handlePageInputChange}
              onKeyDown={handlePageInputKeyDown}
              onBlur={handlePageInputBlur}
              className="w-8 h-6 text-center text-xs font-medium text-slate-900 bg-transparent border-b border-slate-300 focus:border-slate-500 focus:outline-none transition-colors"
            />
            <span className="text-xs text-slate-400">/</span>
            <span className="text-xs text-slate-500 min-w-[16px]">{numPages || '-'}</span>
          </div>
          <button
            onClick={goToNextPage}
            disabled={currentPage >= numPages || numPages === 0}
            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:bg-transparent"
            title="Next Page (→)"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="w-px h-4 bg-slate-300" />

        <div className="flex items-center gap-1">
          <button
            onClick={zoomOut}
            disabled={scale <= 0.5}
            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:bg-transparent"
            title="Zoom Out"
          >
            <MinusIcon className="w-3 h-3" />
          </button>
          <span className="text-xs text-slate-600 font-medium min-w-[36px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={zoomIn}
            disabled={scale >= 3.0}
            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:hover:bg-transparent"
            title="Zoom In"
          >
            <PlusIcon className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
