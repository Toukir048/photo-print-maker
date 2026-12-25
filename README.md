# 📸 Photo Print Maker

Turn any picture into a print-ready PDF, PNG or JPG for glossy photo paper: passport photos, stamp size, 4R, full page and more. It runs in the browser, with nothing to install.

**🔗 Live website: https://toukir048.github.io/photo-print-maker/**

![Photo Print Maker with two rows of passport photos and two rows of 2 × 2 inch photos on one A4 page](docs/screenshot.png)

## What it does

- **AI background change:** white, sky blue, light grey, red or any colour
- **AI photo improvement:** makes small or blurry photos sharper and fixes the light, with one-click undo
- **Download as PDF, PNG or JPG:** several PNG or JPG pages come in one ZIP
- **Photo sizes:** passport (35×45, 40×50, 45×55 mm), 2×2 inch, stamp, wallet, 3R, 4R, 5R, full page, several per page, or a custom size
- **Paper sizes:** A3, A4, A5, A6, 4R, 5R and Letter, portrait or landscape
- **Copies:** type a number, add a full row, or fill the page
- **Mixed sizes:** put different sizes on the same page, each in its own rows
- **Leftover paper:** print the next order on the unused part of a sheet
- **Paper use list:** shows the photos on each page, how much paper is used and how much is left
- **Print history:** a 14-day chart and a list of past downloads, kept in this browser. Tap **Use this paper** on a past order to print on what is left of that sheet
- **Editing:** crop, zoom and rotate each picture
- **Border:** choose the colour and the thickness in mm
- **Print quality:** up to 300 dpi, with a warning when a picture is too small
- **Private:** pictures stay on your device and are never uploaded

## Technology

| Technology | Used for |
| --- | --- |
| HTML5 | Page structure |
| CSS3 (Grid, Flexbox, variables) | Responsive layout, light and dark theme |
| JavaScript (ES6+, no framework) | Layout, editing and all app logic |
| Canvas API | Live preview, crop, rotate and image export |
| Custom PDF writer in JavaScript | Builds the PDF at exact mm sizes, with no PDF library |
| [MODNet](https://github.com/ZHKKKe/MODNet) (AI model) | Cuts the person out for background change |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (AI model) | Improves small or blurry photos |
| [ONNX Runtime Web](https://onnxruntime.ai) with WebGPU or WebAssembly | Runs the AI models inside the browser |
| Web Worker | Keeps the page responsive while the AI works |
| localStorage | Remembers settings and the print history |
| Google Fonts | Familjen Grotesk typeface |
| GitHub Pages | Hosting |

## Check it live

1. Open **https://toukir048.github.io/photo-print-maker/** on a phone or computer.
2. Click **Add pictures** and choose a photo.
3. Set the size and the number of copies.
4. Under **AI tools**, choose a background colour or click **Improve photo**.
5. Choose the paper size.
6. Choose PDF, PNG or JPG, then click **Download**.

The first use of each AI tool downloads its files, so it takes longer. Later uses are faster.

### Print settings

- Scale: **100%** or **Actual size**, not "Fit to page"
- Paper type: **glossy photo paper**
- Quality: **High**

## Get the code

You need [Git](https://git-scm.com/downloads).

**First time, clone the repo:**

```bash
git clone https://github.com/Toukir048/photo-print-maker.git
cd photo-print-maker
```

There is no build step and no `npm install`. Start a small local server, because the AI tools do not work when the file is opened directly:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. The VS Code Live Server extension works too.

**Later, pull the newest changes:**

```bash
git pull origin main
```

**Send your own changes** (needs write access to the repo):

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

GitHub Pages updates the live website after each push, usually within a few minutes.

## Files

```
photo-print-maker/
├── index.html            the app: HTML, CSS and JavaScript
├── ai-worker.js          runs the AI models in the background
├── models/               AI model files and their licenses
├── README.md
└── docs/screenshot.png   image used in this README
```

## AI model licenses

MODNet is under the Apache License 2.0 and Real-ESRGAN is under the BSD 3-Clause License. See [models/NOTICE.md](models/NOTICE.md).

## Author

**Made by Toukir**

[GitHub](https://github.com/Toukir048) · [LinkedIn](https://www.linkedin.com/in/toukir-sarder) · [Portfolio](https://portfolio-toukir048.netlify.app)
