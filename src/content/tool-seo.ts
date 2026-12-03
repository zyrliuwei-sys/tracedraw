/**
 * Long-form SEO copy for the six tool pages.
 *
 * Each article is written around TraceDraw's core keywords and the tool's
 * primary search terms (e.g. "cdr viewer online", "cdr to svg", "free
 * coreldraw alternative") so every tool page is a real, crawlable resource —
 * not a title swap. Rendered below the editor on each tool page.
 */

export type SeoBlock =
  | { heading: string; paragraphs: string[] }
  | { heading: string; bullets: string[] };

export const TOOL_SEO: Record<string, SeoBlock[]> = {
  'vector-editor': [
    {
      heading: 'What is an online vector editor?',
      paragraphs: [
        'A vector editor builds graphics out of paths — mathematically defined lines, curves and shapes — instead of pixels. That is why a vector logo stays crisp whether it is printed on a business card or stretched across a billboard. TraceDraw AI puts a full vector editor online, so you can create and edit vector graphics in your browser without downloading or installing anything.',
        'Unlike a raster editor that stores individual dots, this online vector editor keeps every object — a rectangle, a bezier curve, a line of text — fully editable. You can move a node, change a fill, or rework a path at any time, then export a clean SVG, PDF or PNG. For designers, print shops and anyone who works with scalable graphics, a free vector editor in the browser removes the barrier of expensive desktop software.',
      ],
    },
    {
      heading: 'Why edit vectors with TraceDraw AI?',
      bullets: [
        'No installation — the editor runs as WebAssembly in any modern browser, on Windows, macOS, Linux, Chromebooks and tablets.',
        'True vector output — export real, editable SVG paths and text, not a bitmap wrapped in an SVG file.',
        'Full drawing toolset — rectangles, ellipses, polygons, freehand and bezier curves, pen tools and text.',
        'Node-level control — add, move and smooth individual path nodes and their handles.',
        'Private by design — your drawing is processed locally on your device and never uploaded to a server.',
        'Free to use — no account, no trial and no credit card required.',
      ],
    },
    {
      heading: 'What can you make in a browser vector editor?',
      paragraphs: [
        'An online vector editor covers most everyday design work. You can draw a logo from scratch, lay out a business card, build a poster, design packaging, or prepare artwork for laser cutting and vinyl plotters. Because everything stays editable, you can start with a rough shape and refine it into a finished graphic without starting over.',
        'Text is a first-class object too: set fonts, sizes and letter-spacing, and convert text to outlines when a file needs to travel to a printer or a machine that does not have your fonts installed.',
      ],
    },
    {
      heading: 'Online vector editor vs. desktop software',
      paragraphs: [
        'Desktop editors such as CorelDRAW and Illustrator are powerful, but they cost money, need a licence and only run on one machine. A browser vector editor like TraceDraw AI gives you the core of that workflow anywhere you have an internet connection — or, once the editor has loaded, entirely offline. Open an SVG, draw something new, or convert a file, all from the same tab.',
        'For most users the difference is time, not capability. You can open a file, make a change and export it in minutes, without the learning curve of a full desktop suite. When you need the advanced print and prepress features, export your work to SVG or PDF and continue in the desktop tool of your choice.',
      ],
    },
    {
      heading: 'Which files can I open and export?',
      paragraphs: [
        'TraceDraw AI opens SVG and CorelDRAW (.cdr) files, plus a wide range of other formats. You can export your drawing as SVG for the web and further editing, as PDF for print and sharing, and as PNG at any resolution for previews and social media. The editor also writes EPS, DXF and AI when you need to hand a file to a specific production workflow.',
      ],
    },
    {
      heading: 'Tips for editing vectors in the browser',
      paragraphs: [
        'Keep text as text until the very end: you can always convert it to outlines before export, but you cannot recover editable text from outlines. Use layers to keep a drawing organised, and name your objects — it makes selecting the right path far easier when a design grows. Finally, export SVG for anything that will be resized or edited again, and PNG only when you need a fixed-size image.',
      ],
    },
    {
      heading: 'Who uses an online vector editor?',
      bullets: [
        'Designers and illustrators who need a free, cross-platform drawing tool.',
        'Print and sign shops that open and adjust customer artwork.',
        'E-commerce sellers producing logos, labels and packaging.',
        'Laser-cutting and CNC users who need clean, editable vector paths.',
      ],
    },
  ],

  'cdr-viewer': [
    {
      heading: 'What is a CDR viewer?',
      paragraphs: [
        'A CDR file is the native format of CorelDRAW. If someone sends you a .cdr file and you do not own CorelDRAW, you cannot normally open it at all. A CDR viewer solves exactly that problem: it lets you open and inspect CorelDRAW files without CorelDRAW installed.',
        'TraceDraw AI is a free CDR viewer online. You open the file in your browser, preview its pages, layers and objects, and then either convert it to a format you can use (SVG, PDF or PNG) or continue into the editor to make changes. There is nothing to install and no file is uploaded to a server.',
      ],
    },
    {
      heading: 'Why open CDR files in the browser?',
      bullets: [
        'No CorelDRAW licence needed — view .cdr files on any computer, including Mac and Linux.',
        'CDR versions 1 through 27 are read, covering files from the earliest CorelDRAW releases to current ones.',
        'Local processing — your file is opened on your device and never leaves it.',
        'Instant conversion — export the opened design to SVG, PDF or PNG right from the viewer.',
        'Free and anonymous — no account or sign-up required.',
      ],
    },
    {
      heading: 'How to view a CDR file online',
      paragraphs: [
        'Launch the viewer and open your .cdr file from the file menu, or simply drag it into the window. The design appears on a canvas you can zoom and pan. Use the object and layer panels to see how the drawing is organised — every page, layer and named object is listed, so you can inspect a design exactly as its author built it.',
        'When you are done reviewing, export the file as SVG, PDF or PNG, or move straight into the editor to change text, colours or shapes.',
      ],
    },
    {
      heading: 'Is a browser CDR viewer as good as CorelDRAW?',
      paragraphs: [
        'For viewing, yes — a CDR viewer online shows you the real content of the file, not a flattened preview. For editing, the embedded editor covers text, colours, shapes, sizes, positions and layers. A small number of very advanced, CorelDRAW-specific effects may not translate perfectly, but the core of any design opens cleanly, and anything that cannot be mapped is reported rather than silently dropped.',
      ],
    },
    {
      heading: 'CDR viewer vs. converting the file',
      paragraphs: [
        'You do not have to choose. The viewer and the converter are the same engine: open a .cdr file to inspect it, and export it the moment you need to. If you already know you need a different format, jump straight to the CDR to SVG, CDR to PDF or CDR to PNG tools.',
      ],
    },
    {
      heading: 'What to do when a CDR file will not open',
      paragraphs: [
        'Very old or heavily customised files can sometimes fail. Start by confirming the file ends in .cdr and is not corrupt; if it still will not open, the viewer reports what it could not map rather than showing a broken result. Try opening the same file after saving it as a newer CDR version, or use the CDR to PDF route to recover the content in a more portable format.',
      ],
    },
    {
      heading: 'A CDR viewer built into your workflow',
      paragraphs: [
        'Because the viewer runs in the browser, it fits into any workflow: check a supplier&apos;s artwork before printing, review a designer&apos;s file before signing off, or archive a copy of a design as SVG or PDF. No software to install, no licence to renew — just open the file and go.',
      ],
    },
  ],

  'cdr-editor': [
    {
      heading: 'Edit CDR files without CorelDRAW',
      paragraphs: [
        'A CDR editor opens the native CorelDRAW format and lets you change it — text, colours, shapes, sizes, positions and layers — without owning a CorelDRAW licence. TraceDraw AI is a free CDR editor online that runs in your browser, so you can revise a client&apos;s artwork from any computer.',
        'This makes it a practical free CorelDRAW alternative for anyone who receives .cdr files but does not want to pay for the full desktop suite. Open the file, make your edits, and export the result as SVG, PDF or PNG.',
      ],
    },
    {
      heading: 'What can you edit in a CDR file?',
      bullets: [
        'Text — change wording, fonts, sizes and letter-spacing.',
        'Colours — edit fills and outlines, including gradients.',
        'Shapes — resize, rotate, reposition and rework paths and nodes.',
        'Layers — show, hide, lock and reorder the objects in a design.',
        'Pages — work across multi-page documents.',
      ],
    },
    {
      heading: 'How to edit a CDR file online',
      paragraphs: [
        'Launch the editor and open your .cdr file from the file menu or by dragging it into the window. The drawing opens on a canvas with the full vector toolbox: draw, select, shape and text tools, plus layer and object panels. Every change is undoable, so you can experiment freely.',
        'When your edits are done, export as SVG for further editing, as PDF for print and sharing, or as PNG for a quick preview. The editor can also write CDR versions 7 through 27 when you need to hand the file back in its native format.',
      ],
    },
    {
      heading: 'CDR editor vs. CorelDRAW',
      paragraphs: [
        'CorelDRAW is a mature professional suite; TraceDraw AI is a browser tool that covers the everyday editing most people actually need. If your work is opening a .cdr file, changing some text and colours, and exporting it, the online editor gets you there in minutes — free, on any platform, without installing software.',
        'For heavy print-production work — complex separations, imposition, specialised effects — export your edited file to SVG or PDF and continue in a desktop tool.',
      ],
    },
    {
      heading: 'A free CorelDRAW alternative for Mac and Linux',
      paragraphs: [
        'CorelDRAW does not run on macOS or Linux, which leaves a lot of designers without a way to open the files they receive. A browser CDR editor works on every platform, so a Mac or Linux user can open, edit and export CorelDRAW files as easily as a Windows user. That is the whole point of a CorelDRAW alternative that lives on the web.',
      ],
    },
    {
      heading: 'Editing CDR files safely',
      paragraphs: [
        'Work on a copy of the original file, and keep the source version untouched. Because editing happens locally in your browser, the file never leaves your device — which matters when you are handling a client&apos;s artwork under an NDA. Export to SVG or PDF when you hand work back, so the recipient can open it without CorelDRAW.',
      ],
    },
    {
      heading: 'CDR editing for print and production',
      paragraphs: [
        'Print and sign shops use the editor to make last-minute fixes to customer files: correct a typo, adjust a cut line, or change a colour before sending a job to press or to a plotter. Vector paths stay vector, so a laser cutter or vinyl plotter receives clean, editable geometry rather than a flattened image.',
      ],
    },
  ],

  'cdr-to-svg': [
    {
      heading: 'Convert CDR to SVG',
      paragraphs: [
        'SVG is the standard vector format of the web: small, scalable and editable in every design tool and code editor. Converting a CDR file to SVG turns a CorelDRAW drawing into a universal vector that opens anywhere — in browsers, in Figma and Illustrator, in laser-cutting software and on the web.',
        'TraceDraw AI converts CDR to SVG for free, in your browser. Open your .cdr file and export it as a true, editable SVG — real paths and text, not a bitmap hidden inside an SVG wrapper.',
      ],
    },
    {
      heading: 'Why convert CDR to SVG?',
      bullets: [
        'Universal compatibility — SVG opens in every modern browser and design tool.',
        'Editable output — the result is real vector paths you can keep working on.',
        'Web-ready — SVG is ideal for logos, icons, illustrations and interactive graphics.',
        'Lossless — scaling a vector never blurs, whatever the final size.',
        'Free and private — conversion happens on your device; nothing is uploaded.',
      ],
    },
    {
      heading: 'How to convert CDR to SVG online',
      paragraphs: [
        'Open the converter and load your .cdr file from the file menu or by dragging it in. Review the design, make any adjustments you need, then export as SVG and download the file. There are no watermarks, no file-size limits beyond what your browser can handle, and no account required.',
      ],
    },
    {
      heading: 'Is the SVG a real vector?',
      paragraphs: [
        'Yes. The converter produces genuine vector paths and text, so the SVG stays crisp at any size and remains editable. If you need a pixel image instead, use the CDR to PNG tool; if you need a print document, use CDR to PDF.',
      ],
    },
    {
      heading: 'Which CDR versions convert to SVG?',
      paragraphs: [
        'CDR format versions 1 through 27 are read, which covers essentially every CorelDRAW file ever produced. Most files convert cleanly; if a specific file does not open correctly, the viewer reports what it could not map rather than exporting a broken result.',
      ],
    },
    {
      heading: 'CDR to SVG for web design',
      paragraphs: [
        'SVG is the format the web is built on, which makes CDR to SVG conversion the bridge between print artwork and online use. Once a CorelDRAW logo is an SVG, it drops into a website, an app, or a CSS background at any size without losing quality — and it can be styled or animated directly in code.',
      ],
    },
    {
      heading: 'Troubleshooting a CDR to SVG conversion',
      paragraphs: [
        'If text looks different after conversion, the original file may use a font you do not have installed; convert the text to outlines first if exact appearance matters. For very large files, export page by page to keep each SVG small and fast to load. Everything runs locally, so there is no file-size limit beyond your browser&apos;s memory.',
      ],
    },
  ],

  'cdr-to-pdf': [
    {
      heading: 'Convert CDR to PDF',
      paragraphs: [
        'PDF is the universal document format for print and sharing. Converting a CDR file to PDF turns a CorelDRAW drawing into a file any printer, client or colleague can open — on any device, without any design software.',
        'TraceDraw AI converts CDR to PDF for free in your browser. Open your .cdr file and export it as a print-ready PDF, with the vector quality preserved so text and lines stay sharp at any size.',
      ],
    },
    {
      heading: 'Why convert CDR to PDF?',
      bullets: [
        'Print-ready — the PDF export supports the PDF/X standards used by professional printers.',
        'Share with anyone — every device has a PDF viewer.',
        'Vector quality preserved — no rasterisation, no blurry text.',
        'Multi-page support — convert documents with several pages in one file.',
        'Free and private — conversion runs locally, nothing is uploaded.',
      ],
    },
    {
      heading: 'How to convert CDR to PDF online',
      paragraphs: [
        'Launch the converter and open your .cdr file. Preview the design and check each page, make any final adjustments, then export as PDF and download. You can produce a single PDF from a multi-page CorelDRAW document, ready to send to a print shop or a client.',
      ],
    },
    {
      heading: 'Is the PDF good enough for professional printing?',
      paragraphs: [
        'For most work, yes. The export preserves vector paths and text and supports PDF/X, which is what print shops ask for. For the most demanding prepress jobs — custom separations or imposition — export to PDF and finalise in a desktop print tool.',
      ],
    },
    {
      heading: 'CDR to PDF vs. CDR to SVG',
      paragraphs: [
        'Choose PDF when the destination is print or a non-designer who just needs to view the file. Choose SVG when you want a smaller, web-friendly vector that stays editable in design tools. Both conversions are free and run in your browser.',
      ],
    },
    {
      heading: 'CDR to PDF for print shops',
      paragraphs: [
        'Print shops routinely receive CDR files from clients who work in CorelDRAW. Converting those files to PDF standardises the handoff: the shop gets a file it can proof, impose and print without owning CorelDRAW, and the client gets a copy they can open on any device. Vector text and paths are preserved, so output stays sharp at print resolution.',
      ],
    },
    {
      heading: 'Keeping PDF file size down',
      paragraphs: [
        'A PDF with many high-resolution embedded images can grow large. To keep the file manageable, export at the resolution the job actually needs, and prefer vector elements over embedded bitmaps where possible. The PDF export lets you target a file size while keeping text and linework crisp.',
      ],
    },
  ],

  'cdr-to-png': [
    {
      heading: 'Convert CDR to PNG',
      paragraphs: [
        'PNG is the go-to raster format for the web: it supports transparency, keeps text and lines sharp, and opens everywhere. Converting a CDR file to PNG turns a CorelDRAW drawing into a high-resolution image you can use in websites, social media, slides and previews.',
        'TraceDraw AI converts CDR to PNG for free in your browser. Open your .cdr file and export it as a PNG at any resolution, with an optional transparent background.',
      ],
    },
    {
      heading: 'Why convert CDR to PNG?',
      bullets: [
        'Transparent backgrounds — export logos and graphics with a clean, transparent canvas.',
        'Any resolution — set the output size in pixels or by DPI.',
        'Universal — PNG opens in every app and every browser.',
        'Great for previews — share a quick image of a design without sending the source file.',
        'Free and private — conversion happens on your device; nothing is uploaded.',
      ],
    },
    {
      heading: 'How to convert CDR to PNG online',
      paragraphs: [
        'Open the converter and load your .cdr file. Preview the design, choose the pixel dimensions or DPI you need, and select a transparent background if you want one. Then export as PNG and download the image at full resolution.',
      ],
    },
    {
      heading: 'PNG vs. SVG — which should I export?',
      paragraphs: [
        'PNG is a raster image made of pixels: ideal for the web, social media and previews, but it blurs when scaled up. SVG is a vector that stays crisp at any size and remains editable. If you need a scalable, editable file, convert CDR to SVG; if you need a ready-to-post image, export PNG.',
      ],
    },
    {
      heading: 'What resolution can I export?',
      paragraphs: [
        'Any resolution. The PNG export lets you set the output size in pixels or by DPI, so you can produce a small thumbnail or a full-resolution image for print-quality previews. Higher resolutions simply take a little longer to render, all locally in your browser.',
      ],
    },
    {
      heading: 'Transparent PNG export tips',
      paragraphs: [
        'A transparent PNG is the cleanest way to drop a logo or graphic onto any background. Export with transparency on, then place the result on a website, a slide or a product mockup. Remember that a transparent PNG is still a raster image — for a scalable version, export SVG instead.',
      ],
    },
    {
      heading: 'PNG resolution for print vs. web',
      paragraphs: [
        'For the web, 72 DPI is usually enough; for print previews, aim for 300 DPI. Because the export is resolution-independent, set the pixel dimensions you need and let the converter rasterise the vector at that exact size — the source drawing stays perfectly sharp no matter how large the output.',
      ],
    },
  ],
};
