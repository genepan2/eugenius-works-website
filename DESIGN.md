---
name: Eugenius Works
description: Two words that become the logo. One ink, one typeface, three columns. One frame, one header and one footer for all pages.
colors:
  ink: "#000"
  paper: "#fff"
typography:
  page-name:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.03em"
  name:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.17
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  quote:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.15em"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "0.77em"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  none: "0"
spacing:
  edge: "0.9375rem"
  row-padding: "1.25rem 0.9375rem 1.75rem"
components:
  link:
    textColor: "{colors.ink}"
  link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.5rem"
    height: "44px"
  button-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-disabled:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.65rem"
  notice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.9rem"
  work-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "{spacing.row-padding}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "0.5rem 0.75rem"
---

# Design System: Eugenius Works

## Overview

**Creative North Star: "Two words"**

The company name is the structure of the site. "Eugenius" is the person and "Works" is the work. The landing page holds these two sections and nothing else. When the visitor scrolls, the two words meet at the top of the window and become the logo. Every other page starts with that finished logo in the same place, and uses the same columns, the same rows and the same footer.

The interface is plain and has only text. The one exception is the pictures of the works and the portrait. It has one ink, one typeface and three columns. Lists are rows between hairlines. Status is a word. Forms are plain boxes. There is no symbol except the logo icon, no frame, and no motion except the change of the two words into the logo. Interface color stays out, because the images that come later are in color and must stand alone.

The owner selected this structure from a rendered mockup (`.impeccable/mocks/plain/c-desktop.png`) after he rejected an earlier version with status dots. Build a visual change in a worktree, serve it as a live preview, and open the pull request after the owner approves the preview.

**Key Characteristics:**
- One ink on one paper. No third value.
- One typeface, Archivo, in two weights: 400 and 600.
- One page name on each page, except the landing page.
- Three columns on every page: logo and notes, text, pictures. Nothing is centered.
- Hairlines of 1px rule the rows. Corners are square.
- Status is a word.
- No motion, with one exception: the two words become the logo.

## Colors

The palette is two values: pure black ink on pure white paper.

### Primary
- **Ink** (`colors.ink`): all text, all hairlines, the field borders, the solid button, the hover background of a link, the text selection, the caret and the form accent color. The favicon is a plain ink square.

### Neutral
- **Paper** (`colors.paper`): the page, the field background, and the text color on every inverted surface. The browser theme color is also paper.

### Named Rules
**The One Ink Rule.** The interface has two values and no value between them. Gray, tint, opacity and gradient are not available. The default Tailwind palette is removed (`--color-*: initial`). A test fails the build output when it finds a color other than black or white.

**The Color Is For Pictures Rule.** Color enters the site only through images: a work `cover`, a post `cover`, an image in a post body. The interface around them stays ink and paper.

**The No-Highlight Rule.** Code blocks have no syntax colors. Syntax highlighting is off in the build configuration.

## Typography

**Display Font:** Archivo Variable (self-hosted through `@fontsource-variable/archivo`, latin file preloaded), with "Archivo Fallback"
**Body Font:** Archivo Variable, the same family
**Label/Mono Font:** Archivo for labels. Code in post bodies uses the system monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) at 0.85em. This is the only other family.

**Character:** One plain grotesque does all the work. Names are demi-bold and tight. All other text is regular weight.

"Archivo Fallback" is local Arial or Helvetica with adjusted metrics (`size-adjust: 98.4%`, `ascent-override: 89.2%`, `descent-override: 21.3%`, `line-gap-override: 0%`). The font swap does not move the layout.

### Hierarchy
All sizes from 66.25rem scale with the window. The pixel values below are for a window of 1440px.
- **Landing word**: "Eugenius" and "Works" on the landing page are outlines from the logo file, not text in Archivo. The capitals are 36px high, and 26px on a phone.
- **Page name** (600, 56px, 2.75rem on a phone, tracking -0.03em): the `h1` of every page except the landing page: "Works", the title of a work or a post, "Blog", "Contact", "Imprint", "Privacy", "Not found". It has no period. Its capitals start at the height of the logo.
- **Name** (600, 40px, 2.25rem on a phone, tracking -0.02em): the names of works and posts in a list, as an underlined link.
- **Body** (400, 22px with a line of 35px, 1.125rem on a phone): all running text. The about text is 26px, 1.3125rem on a phone.
- **Side note** (400, same size as body): the status words, the dates and the headings of the legal pages, in the left column. They all look the same.
- **Post body headings:** `h2` is 1.35em and `h3` is 1.1em, both 600.
- **Quote** (400, 1.15em, line-height 1.4): block quotes in a post, behind a 1px ink rule at the left with 1.5rem padding.
- **Label** (400, 0.77em, line-height 1.4, tabular numerals): form labels and the terms in the imprint.

### Named Rules
**The One Name Rule.** Each page except the landing page has exactly one page name. No second line in that size, no headline sentence, no subtitle.

**The Status Is A Word Rule.** The status of a work is the plain word in body text, in the left column (on a phone under the name): live, in progress, prototype, paused, idea. No symbol, size or shape carries status.

## Layout

Every page uses one frame (`.site` in `src/styles/global.css`), set by `src/layouts/BaseLayout.astro`. It has the full width of the window.
- **From 66.25rem:** three columns. In a window of 1440px the left column starts at 40px and holds the logo, status words, dates and headings. The text column starts at 304px and is 576px wide. The picture column is 504px wide at the right edge. All sizes scale with the window up to 1760px.
- **Below 66.25rem:** one column. The picture comes first, then name, note and text. The logo stands in a white bar with a 1px hairline.
- **Rows:** a 1px hairline above each row, from the left edge of the window to the picture column.

**Text pages** (Blog, posts, Contact, Imprint, Privacy, Not found) have one picture each (`src/components/PagePicture.astro`, drawings in `src/assets/pages/`). From 66.25rem it fills the picture column, is as high as the window at most, and stays there while the text scrolls. The page is at least as high as the window. Below 66.25rem the picture stands at the top in the ratio 3:2. The drawings are flat shapes on a 12 × 20 grid, and the main shape is in the middle, because the edges can be cut off.

**The landing page.** Two sections only: "Eugenius" with the three about paragraphs, then "Works" with one row for each work. It has no header. The page has a visually hidden `h1` "Eugenius Works", and the two words are `h2`.
- **From 66.25rem:** the pictures stand without gaps. In a window of 1440px the portrait field goes down to the first picture, and a row is at least 420px high. "Eugenius", "Works" and the status words stand in the left column. The name of a work stands in the text column, above its description.
- **Below 66.25rem:** one column. The portrait comes first, then the text. In a row the picture comes first, then name, status and description. Pictures are 6:5 and go from edge to edge.
- **The logo.** "Eugenius" stays large at the top of the window when the page scrolls. "Works" comes up in the same size and stops right below it. Only at that moment both words become the logo, in 0.41 seconds: they get smaller and move right, and the six bars of the icon grow in the space at the left, three from the top and three from the bottom. Scrolling back reverses it. A visitor who asked for reduced motion gets the logo at once. The logo is 120px wide in a window of 1440px and 105px on a phone. From 66.25rem it stands in the left column only, without a bar. Below that it has a white bar with a 1px hairline.
- **Stand-in:** the ink field is the place of the portrait.

**Images.** A work `cover` fills the picture column of its row. A post `cover` takes the place of the page picture. The images in a post body stand in the text column.

**Breakpoints:** 66.25rem (one column or three) and `pointer: coarse` (small link targets grow to 44px).

**Print.** The print style removes the contact form, the footer links and the pager, and prints external link addresses after the link text.

## Elevation & Depth

The system is flat. There are no shadows, no blur, no layers and no tonal steps. A state change swaps ink and paper. It never lifts an element.

### Named Rules
**The Flat Paper Rule.** Nothing stands above the paper, except the logo, which covers the text that scrolls under it. Separation comes from a hairline or from white space, not from depth.

**The No Motion Rule.** Nothing moves, except the two words of the landing page when they become the logo. There is no other transition, no animation, no page transition and no smooth scrolling. A state changes at once.

## Shapes

All corners are square (radius 0). The interface has no circle and no rounded form. Pictures are free. Two tests enforce this on the build output: no `border-radius` other than 0, and no `<circle>` element outside of the pictures.

Two line types exist:
- **1px solid ink:** the hairlines of the rows, the footer rule, the field borders, the notice border, the code block border, the quote rule, the link underline.
- **2px solid ink:** the focus outline, with a 3px offset.

Hairlines divide rows. They do not enclose content. Only form fields, notices and code blocks have a box.

### Named Rules
**The Square Rule.** No rounded corner and no circle, in CSS or in SVG. The tests fail the build when one appears.

**The No Inline Style Rule.** The built HTML has no `style` attribute. All styling is in the stylesheet. A test enforces this. The scripts also change classes only.

**The No Dots Rule.** No dot of any kind. Lists in a post body use a dash marker (`list-style-type: "–  "`), not a round bullet. Separators in a line of text are commas, not middle dots.

## Components

### Page Name
The `h1` at the top of the text column. It names the page and does nothing else. It is not a link.

### Links
- **Rest:** ink text, 1px underline, 0.2em offset.
- **Hover:** ink background, paper text, at once. No transition.
- **Focus:** 2px ink outline, 3px offset.
- No separate pressed state is built.

### Header
Every page except the landing page has it: the finished logo at the top left, in the place and the size that it has on the landing page after the two words met. It stays there when the page scrolls. It is one link to the landing page, and it inverts on hover. Nothing else is in the header.

### Work Row
On the landing page and on `/works/`. A hairline above the text, then the name as an underlined link, the status word, the full description, and the picture. The link of the name also covers the picture. The pictures are flat drawings on a 12 × 10 grid in `src/assets/works/`. On `/works/` an ink field stands beside the page name, above the first picture.

### Text Row
`src/components/Entry.astro`: a heading in the left column and the text beside it, with a hairline above. The legal pages use it. The post list uses the same row: the name of the post as an underlined link, the date at the left, the description below the name. An empty blog shows the line "No posts yet." and the footer shows no blog link.

### Post Page
The title is the page name. The date, the tags and the reading time ("4 min read") stand at the left with commas between them, and the text stands in the text column. A row "Share" closes the page (X, LinkedIn, Email), with commas between the links. The links are plain links without a script.

### Work Page
A work row with the page name instead of a link. Below the description stand the optional body and one line with the links (Website, Repository, Send a note), with commas between them.

### Pager
Two low rows below a work: "Next" and "Previous" at the left, the name of the work as a link, and a strip of its picture (half the height of a work row, 3:1 on a phone). The footer has the link to all works.

### Contact Form
The form is on `/contact/` only. The intro sentence stands under the page name. The form stands in the text column of the row below.
- **Fields:** a fine-print label above each field. The field is a plain box: 1px ink border, paper background, padding 0.5rem 0.65rem, body type. Fields are 1.25rem apart.
- **Textarea:** the same box. It is at least six lines high, grows with the content and cannot be resized by hand. A browser without `field-sizing` cannot grow it, so there it can be resized vertically.
- **Focus:** the 2px ink outline with 3px offset.
- **Invalid:** only after the visitor touched the field (`:user-invalid`): a second 1px ink line inside the border, and the label adds "– check this field" in weight 600. The line "All fields are required." stands at the left of the form, on a phone above it.
- **Notice:** success, failure and busy use the same form, a 1px ink box with padding 0.6rem 0.9rem. The words carry the meaning. After a successful send the notice replaces the form. The script shows it with a class, not with an inline style. The form works without JavaScript.

### Button
- **Shape:** square, 1px ink border, minimum height 44px, padding 0.6rem 1.5rem, weight 600.
- **Rest:** solid ink with paper text.
- **Hover:** paper with ink text.
- **Disabled:** stays solid ink with paper text. The cursor shows progress and the label changes to "Sending…". It never turns gray.

### Footer
The same on every page. A 1px hairline, then all links in the text column: the pages of the site, and after a wide gap LinkedIn and X. The copyright line stands on ink in the picture column. On a phone LinkedIn and X stand in their own row, and the copyright line stands on ink below them. Links wrap with a 1.25rem gap.

### Skip Link
Ink background, paper text, fine print. It is off screen until it gets focus, then stands at the top left.

### Code and Quotes (post bodies)
Inline code and code blocks use the monospace stack. A code block has a 1px ink border, 1rem padding and horizontal scroll, and no colors. A horizontal rule is a 1px ink line. An unordered list uses a dash marker (`"–  "`), and an ordered list uses decimals.

### Social Card
`scripts/og/og.html` draws the 1200 × 630 card: "Eugenius" and "Works" on two lines at 150px, weight 600, at the left, with the first sentence of the about text below at 34px.

## Do's and Don'ts

### Do:
- **Do** build a visual change in a worktree, serve it as a live preview, and open the pull request after the owner approves the preview.
- **Do** use only `colors.ink` and `colors.paper`. Show a state through inversion, a hairline or a word.
- **Do** start each page with one page name at the top of the text column.
- **Do** keep all content in the three columns.
- **Do** write the status of a work as a word.
- **Do** rule lists with 1px ink hairlines and keep all corners square.
- **Do** give keyboard focus the 2px ink outline with 3px offset.
- **Do** set long text in the text column.
- **Do** keep the disabled button solid ink, and tell the visitor about the state with the label and the cursor.

### Don't:
- **Don't** add gray, opacity, a tint, a gradient or a shadow. An element is ink or paper.
- **Don't** add a second typeface to the interface. The monospace stack is for code in post bodies only.
- **Don't** round a corner or draw a circle. The tests fail.
- **Don't** write a `style` attribute into the markup. The tests fail.
- **Don't** add a second page name or a header or footer for one page only.
- **Don't** center content.
- **Don't** add motion other than the logo change of the landing page: no transition, no animation, no page transition, no smooth scrolling.
- **Don't** use a round bullet or a middle dot. Lists use a dash marker and separators are commas.
- **Don't** color code. Syntax highlighting stays off.

### Rejected, do not reintroduce:
The owner saw these in an earlier build and rejected them on 2026-10-06 ("remove this whole dots thing, it must go. I want a plain structure").
- Status dots, or any symbol, size or shape that carries status.
- Circles of any kind.
- Frames around content (the keyline "ad" frame).
- A headline sentence above the about text.
- A dashed coupon around the contact form.
- Page transitions.
- A contact form, a blog list or any third section on the landing page.
- Round bullets in lists.
- Middle-dot separators.
