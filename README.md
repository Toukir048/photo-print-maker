# 📸 Photo Print Maker

Turn any picture into a print-ready PDF for glossy photo paper: passport photos, stamp size, 4R, full page and more. It runs in the browser, with nothing to install.

**🔗 Live website: https://toukir048.github.io/photo-print-maker/**

![Photo Print Maker with two rows of passport photos and two rows of 2 × 2 inch photos on one A4 page](docs/screenshot.png)

## What it does

- **Photo sizes:** passport (35×45, 40×50, 45×55 mm), 2×2 inch, stamp, wallet, 3R, 4R, 5R, full page, several per page, or a custom size
- **Paper sizes:** A3, A4, A5, A6, 4R, 5R and Letter, portrait or landscape
- **Copies:** type a number, add a full row, or fill the page
- **Mixed sizes:** put different sizes on the same page, each in its own rows
- **Leftover paper:** print the next order on the unused part of a sheet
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
| localStorage | Remembers paper, border and leftover settings |
| Google Fonts | Familjen Grotesk typeface |
| GitHub Pages | Hosting |

## Check it live

1. Open **https://toukir048.github.io/photo-print-maker/** on a phone or computer.
2. Click **Add pictures** and choose a photo.
3. Set the size and the number of copies.
4. Choose the paper size.
5. Click **Download PDF**.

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

Then open `index.html` in your browser. There is no build step and no `npm install`.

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
├── index.html            the whole app: HTML, CSS and JavaScript
├── README.md
└── docs/screenshot.png   image used in this README
```

## Author

**Made by Toukir**

[GitHub](https://github.com/Toukir048) · [LinkedIn](https://www.linkedin.com/in/toukir-sarder) · [Portfolio](https://portfolio-toukir048.netlify.app)
