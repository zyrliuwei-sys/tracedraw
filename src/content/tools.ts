/**
 * Tool pages — the six core tools shipped in v1.
 *
 * Each entry drives a full SEO page (title, description, canonical, breadcrumb
 * + FAQ structured data) and a live, lazy-loaded TraceDraw editor, so every
 * tool page offers the real function it promises — not just a title change.
 */

export interface ToolStep {
  title: string;
  description: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface Tool {
  /** Route path, also the canonical slug (e.g. "cdr-to-svg" → /cdr-to-svg). */
  slug: string;
  /** Short label used in nav grids, footer and breadcrumbs. */
  name: string;
  /** <title> tag. */
  metaTitle: string;
  /** Meta description (also used for Open Graph). */
  metaDescription: string;
  /** Comma-separated keywords for the page. */
  keywords: string;
  /** H1 headline. */
  h1: string;
  /** Short intro paragraph under the H1. */
  intro: string;
  /** Category used for grouping in the tools grid. */
  category: 'edit' | 'view' | 'convert';
  steps: ToolStep[];
  faq: ToolFaq[];
  /** Slugs of related tools shown in the "More tools" strip. */
  related: string[];
}

export const TOOLS: Tool[] = [
  {
    slug: 'vector-editor',
    name: 'Vector Editor',
    metaTitle: 'Vector Editor Online — Free SVG Editor | TraceDraw AI',
    metaDescription:
      'Free online vector graphics editor. Draw shapes, curves and text, edit paths and layers, and export SVG, PDF and PNG — right in your browser. No install, no sign-up.',
    keywords:
      'online vector editor, vector graphics editor, svg editor online, free vector editor, vector drawing tool',
    h1: 'Online Vector Editor',
    intro:
      'Create and edit true vector graphics from scratch in your browser. Draw rectangles, ellipses, polygons, curves and text, fine-tune every node, and export clean SVG, PDF or PNG — all without installing anything.',
    category: 'edit',
    steps: [
      {
        title: 'Open the editor',
        description:
          'Click Launch to start the editor right here in your browser. It loads once, then runs entirely on your device.',
      },
      {
        title: 'Draw and edit',
        description:
          'Use the toolbox to draw shapes and freehand curves, add text, adjust fills, strokes and layers, and undo any change.',
      },
      {
        title: 'Export your work',
        description:
          'Export to SVG, PDF or PNG at the resolution you need, or keep editing whenever you like.',
      },
    ],
    faq: [
      {
        question: 'Is the vector editor really free?',
        answer:
          'Yes. The editor is free to use with no account and no trial limits. Files are processed locally in your browser.',
      },
      {
        question: 'Can I open existing SVG files?',
        answer:
          'Yes. Open any SVG file and continue editing its shapes, text and paths directly in the editor.',
      },
      {
        question: 'Which formats can I export?',
        answer:
          'You can export your design as SVG, PDF or PNG, at the resolution you choose.',
      },
      {
        question: 'Do I need to install anything?',
        answer:
          'No. The editor runs as WebAssembly in your browser — there is nothing to download or install.',
      },
    ],
    related: ['cdr-viewer', 'cdr-editor', 'cdr-to-svg', 'cdr-to-png'],
  },
  {
    slug: 'cdr-viewer',
    name: 'CDR Viewer',
    metaTitle: 'CDR Viewer Online — Open CDR Files Free | TraceDraw AI',
    metaDescription:
      'View CorelDRAW (.cdr) files online without installing CorelDRAW. Open your file in the browser, preview every page and layer, then convert or continue editing.',
    keywords:
      'cdr viewer online, open cdr file online, view cdr files, coreldraw viewer, free cdr viewer',
    h1: 'CDR Viewer Online',
    intro:
      'Open and inspect CorelDRAW (.cdr) files without CorelDRAW. Upload your file, preview its pages, layers and objects in your browser, then move into the editor or convert it to SVG, PDF or PNG.',
    category: 'view',
    steps: [
      {
        title: 'Open your file',
        description:
          'Launch the viewer, then open your .cdr file from the File menu or drag it into the window.',
      },
      {
        title: 'Preview and inspect',
        description:
          'Zoom and pan across pages, and browse layers and objects to see exactly what is in the design.',
      },
      {
        title: 'Convert or edit',
        description:
          'Export to SVG, PDF or PNG, or jump straight into editing to make changes.',
      },
    ],
    faq: [
      {
        question: 'Do I need CorelDRAW installed?',
        answer:
          'No. The viewer reads .cdr files entirely in your browser — CorelDRAW is not required.',
      },
      {
        question: 'Which .cdr versions are supported?',
        answer:
          'CDR format versions 1 through 27 are read. If a file does not open correctly, you will get a clear message rather than a silent failure.',
      },
      {
        question: 'Is my file uploaded to a server?',
        answer:
          'No. Your file is opened locally in your browser and never leaves your device.',
      },
      {
        question: 'Can I convert the file I am viewing?',
        answer:
          'Yes — export the opened design to SVG, PDF or PNG directly from the viewer.',
      },
    ],
    related: ['cdr-editor', 'cdr-to-svg', 'cdr-to-pdf', 'vector-editor'],
  },
  {
    slug: 'cdr-editor',
    name: 'CDR Editor',
    metaTitle: 'CDR Editor Online — Edit CDR Files Free | TraceDraw AI',
    metaDescription:
      'Edit CorelDRAW (.cdr) files online without CorelDRAW. Change text, colors, shapes and layers in your browser, then export SVG, PDF or PNG.',
    keywords:
      'cdr editor online, edit cdr file online, coreldraw alternative, edit cdr without coreldraw, free cdr editor',
    h1: 'CDR Editor Online',
    intro:
      'Open a .cdr file and edit it directly in your browser — no CorelDRAW license needed. Change text, colors, shapes, sizes and layers, then export the result as SVG, PDF or PNG.',
    category: 'edit',
    steps: [
      {
        title: 'Open a .cdr file',
        description:
          'Launch the editor and open your CorelDRAW file from the File menu or by dragging it in.',
      },
      {
        title: 'Make your edits',
        description:
          'Edit text, colors, shapes, paths and layers with the full vector toolbox — every change is undoable.',
      },
      {
        title: 'Export',
        description:
          'Download the edited design as SVG, PDF or PNG, or keep working on it later.',
      },
    ],
    faq: [
      {
        question: 'Can I edit text and colors in a .cdr file?',
        answer:
          'Yes. Text, colors, shapes, sizes, positions and layers are all editable in the browser.',
      },
      {
        question: 'Can I save back to .cdr format?',
        answer:
          'The editor writes CDR versions 7–27. Export to SVG, PDF and PNG is fully supported and recommended for the widest compatibility.',
      },
      {
        question: 'Is this a CorelDRAW replacement?',
        answer:
          'For opening, editing and converting CDR files it works as a free, browser-based alternative. Some advanced CorelDRAW-specific effects may not translate perfectly.',
      },
      {
        question: 'Is my file private?',
        answer:
          'Yes — files are opened and edited locally in your browser and are never uploaded.',
      },
    ],
    related: ['cdr-viewer', 'vector-editor', 'cdr-to-svg', 'cdr-to-pdf'],
  },
  {
    slug: 'cdr-to-svg',
    name: 'CDR to SVG',
    metaTitle: 'CDR to SVG Converter — Free Online | TraceDraw AI',
    metaDescription:
      'Convert CDR to SVG online, free. Turn CorelDRAW files into editable, scalable SVG vectors in your browser — no install, no upload to servers.',
    keywords:
      'cdr to svg, convert cdr to svg, cdr to svg converter, coreldraw to svg, cdr to svg online',
    h1: 'Convert CDR to SVG',
    intro:
      'Turn a CorelDRAW (.cdr) file into a clean, scalable SVG vector. Open your file in the browser and export it as SVG — the result is a true editable vector, ready for the web, further editing or any vector workflow.',
    category: 'convert',
    steps: [
      {
        title: 'Open your CDR file',
        description:
          'Launch the converter and open your .cdr file from the File menu or by dragging it in.',
      },
      {
        title: 'Review the design',
        description:
          'Preview the opened design and make any tweaks — adjust colors, text or shapes if needed.',
      },
      {
        title: 'Export as SVG',
        description:
          'Export the design as SVG and download a scalable, editable vector file.',
      },
    ],
    faq: [
      {
        question: 'Is the SVG output a real vector?',
        answer:
          'Yes. The converter produces true vector SVG paths and text, not a bitmap wrapped in an SVG.',
      },
      {
        question: 'Is the conversion free?',
        answer:
          'Yes, CDR to SVG conversion is free with no account and no file-size limits beyond what your browser can handle.',
      },
      {
        question: 'Are my files uploaded?',
        answer:
          'No. Conversion happens locally in your browser — your files never leave your device.',
      },
      {
        question: 'Which CDR versions work?',
        answer:
          'CDR format versions 1 through 27 are read. Most CorelDRAW files convert cleanly.',
      },
    ],
    related: ['cdr-to-pdf', 'cdr-to-png', 'cdr-viewer', 'vector-editor'],
  },
  {
    slug: 'cdr-to-pdf',
    name: 'CDR to PDF',
    metaTitle: 'CDR to PDF Converter — Free Online | TraceDraw AI',
    metaDescription:
      'Convert CDR to PDF online, free. Turn CorelDRAW files into print-ready PDF documents in your browser — no install, no upload to servers.',
    keywords:
      'cdr to pdf, convert cdr to pdf, cdr to pdf converter, coreldraw to pdf, cdr to pdf online',
    h1: 'Convert CDR to PDF',
    intro:
      'Convert a CorelDRAW (.cdr) file to a print-ready PDF. Open your file in the browser and export it as PDF — ideal for sharing, reviewing and professional printing.',
    category: 'convert',
    steps: [
      {
        title: 'Open your CDR file',
        description:
          'Launch the converter and open your .cdr file from the File menu or by dragging it in.',
      },
      {
        title: 'Review and adjust',
        description:
          'Preview the design, check the pages and make any final tweaks before exporting.',
      },
      {
        title: 'Export as PDF',
        description:
          'Export the design as a PDF and download a document ready for print or sharing.',
      },
    ],
    faq: [
      {
        question: 'Is the PDF print-ready?',
        answer:
          'Yes. The PDF export preserves vector quality and supports the PDF/X standards used for professional print.',
      },
      {
        question: 'Is the conversion free?',
        answer:
          'Yes, CDR to PDF conversion is free with no account and no hidden limits.',
      },
      {
        question: 'Are my files uploaded?',
        answer:
          'No. Conversion happens locally in your browser — your files never leave your device.',
      },
      {
        question: 'Which CDR versions work?',
        answer:
          'CDR format versions 1 through 27 are read. Most CorelDRAW files convert cleanly.',
      },
    ],
    related: ['cdr-to-svg', 'cdr-to-png', 'cdr-viewer', 'cdr-editor'],
  },
  {
    slug: 'cdr-to-png',
    name: 'CDR to PNG',
    metaTitle: 'CDR to PNG Converter — Free Online | TraceDraw AI',
    metaDescription:
      'Convert CDR to PNG online, free. Turn CorelDRAW files into high-resolution transparent PNG images in your browser — no install, no upload to servers.',
    keywords:
      'cdr to png, convert cdr to png, cdr to png converter, coreldraw to png, cdr to png online',
    h1: 'Convert CDR to PNG',
    intro:
      'Convert a CorelDRAW (.cdr) file to a high-resolution PNG image. Open your file in the browser and export it as PNG at any resolution — perfect for the web, social media and previews.',
    category: 'convert',
    steps: [
      {
        title: 'Open your CDR file',
        description:
          'Launch the converter and open your .cdr file from the File menu or by dragging it in.',
      },
      {
        title: 'Choose resolution',
        description:
          'Preview the design and set the pixel size and transparency you need for the output.',
      },
      {
        title: 'Export as PNG',
        description:
          'Export the design as a PNG image and download it at full resolution.',
      },
    ],
    faq: [
      {
        question: 'Can I export a transparent PNG?',
        answer:
          'Yes. The PNG export supports transparent backgrounds, so logos and graphics come out cleanly.',
      },
      {
        question: 'What resolution can I export?',
        answer:
          'Any resolution — set the output size in pixels or by DPI before exporting.',
      },
      {
        question: 'Is the conversion free?',
        answer:
          'Yes, CDR to PNG conversion is free with no account and no hidden limits.',
      },
      {
        question: 'Are my files uploaded?',
        answer:
          'No. Conversion happens locally in your browser — your files never leave your device.',
      },
    ],
    related: ['cdr-to-svg', 'cdr-to-pdf', 'cdr-viewer', 'vector-editor'],
  },
];

export const TOOLS_BY_SLUG = new Map(TOOLS.map((t) => [t.slug, t]));

/** Canonical page paths — used by the sitemap and internal linking. */
export const TOOL_PATHS = TOOLS.map((t) => `/${t.slug}`);
