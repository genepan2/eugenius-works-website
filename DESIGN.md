---
name: Eugenius Works
description: Two words. One ink, one typeface, one left axis. One display word per page section, and everything else is normal text.
colors:
  ink: "#000"
  paper: "#fff"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "clamp(3.5rem, 11vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  display-long:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "clamp(2.75rem, 11vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  body-reading:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body-strong:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.5
  quote:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.4
  wordmark:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Archivo Variable, Archivo Fallback, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  none: "0"
spacing:
  page-gutter: "clamp(1rem, 4vw, 3rem)"
  word-above: "clamp(3rem, 6vw, 5rem)"
  word-below: "clamp(1.25rem, 2.5vw, 2rem)"
  row-padding: "1.25rem"
  footer-above: "clamp(4rem, 8vw, 7rem)"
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
    padding: "1.25rem 0"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "0.5rem 0.75rem"
---

# Design System: Eugenius Works

## Overview

**Creative North Star: "Two words"**

The company name is the structure of the site. "Eugenius" is the person and "Works" is the work. The landing page holds these two sections and nothing else. When the visitor scrolls, the two words meet at the top of the window and become the logo. Each section starts with its word, set large at the left edge. Everything below the word is normal text.

The interface is plain and has only text. The one exception is the pictures of the works and the portrait. It has one ink, one typeface and one left axis. Lists are rows between hairlines. Status is a word. Forms are plain boxes. There is no symbol except the logo icon, no frame, and no motion except the change of the two words into the logo. Interface color stays out, because the images that come later are in color and must stand alone.

The owner selected this structure from a rendered mockup (`.impeccable/mocks/plain/c-desktop.png`) after he rejected an earlier version with status dots. Build a visual change in a worktree, serve it as a live preview, and open the pull request after the owner approves the preview.

**Key Characteristics:**
- One ink on one paper. No third value.
- One typeface, Archivo, in two weights: 400 and 600.
- One display word for each landing section or page. No other large element.
- One left axis. Nothing is centered. On the landing page a column of pictures stands at the right edge.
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

**Character:** One plain grotesque does all the work. The display word is demi-bold and tight. All other text is regular weight at 19px.

"Archivo Fallback" is local Arial or Helvetica with adjusted metrics (`size-adjust: 98.4%`, `ascent-override: 89.2%`, `descent-override: 21.3%`, `line-gap-override: 0%`). The font swap does not move the layout.

### Hierarchy
- **Display** (600, `clamp(3.5rem, 11vw, 6rem)`, line-height 1, tracking -0.035em): the display word on every page except the landing page. It is the page word: "Works", the title of a work, "Blog", "Contact", "Imprint", "Privacy", "Not found". It has no period. Long words can break.
- **Landing word**: "Eugenius" and "Works" on the landing page are outlines from the logo file, not text in Archivo. The capitals are 36px high in a window of 1440px and 26px on a phone.
- **Work name** (600, 40px in a window of 1440px, 2.25rem on a phone, tracking -0.02em): the names of the works on the landing page.
- **Display, long** (600, `clamp(2.75rem, 11vw, 6rem)`): the title of a work on its own page. The lower floor keeps a long title whole on a 320px screen.
- **Headline** (600, `clamp(2.25rem, 4.6vw, 4rem)`, line-height 1.05, tracking -0.025em, max 22ch, balanced): the title of a blog post. It replaces the display word on a post page.
- **Title** (600, 1.75rem, line-height 1.2, tracking -0.01em): subheads of the legal pages. A post body `h2` is `clamp(1.625rem, 2.5vw, 2.125rem)` and an `h3` is 1.25rem, both 600 at line-height 1.15.
- **Body** (400, 1.1875rem, line-height 1.5): the about text, the work descriptions, form input. `text-wrap: pretty`, manual hyphens.
- **Body, reading** (400, 1.1875rem, line-height 1.6): post bodies, work pages and legal pages in the 36rem column.
- **Body, strong** (600, 1.1875rem): the name of a work in the table and the title of a post in the list. Same size as body.
- **Quote** (400, 1.375rem, line-height 1.4): block quotes in a post, behind a 1px ink rule at the left with 1.5rem padding.
- **Wordmark** (600, 1rem): the two words "Eugenius" and "Works" in the running head of every page except the landing page.
- **Label** (400, 0.875rem, line-height 1.4, tabular numerals): fine print. The status word, dates, form labels, work meta, pager, footer.

### Named Rules
**The One Word Rule.** Each page except the landing page has exactly one large element: its display word, or the post title on a post page. No second large line, no headline sentence, no subtitle in a display size.

**The Status Is A Word Rule.** The status of a work is the plain word in fine print under its name: live, in progress, prototype, paused, idea. No symbol, size or shape carries status.

## Layout

This section describes every page except the landing page, which has its own paragraph below. The page is one column, 76rem wide at most, with a gutter of `clamp(1rem, 4vw, 3rem)`. All content starts at the same left edge: the running head, the display word, the text, the table, the form, the footer. Nothing is centered or right-aligned, except the "next" link of the pager.

**Vertical rhythm.** The display word has `clamp(3rem, 6vw, 5rem)` above it and `clamp(1.25rem, 2.5vw, 2rem)` below it. The first word of a page has `clamp(1.5rem, 3vw, 2.5rem)` above it. The footer stands `clamp(4rem, 8vw, 7rem)` below the content.

**The landing page.** Two sections only: "Eugenius" with the three about paragraphs, then "Works" with one row for each work. It uses the full width of the window and has no header. The page has a visually hidden `h1` "Eugenius Works", and the two words are `h2`.
- **From 66.25rem:** text at the left, a column of pictures at the right edge, without gaps. All sizes scale with the window up to 1760px. In a window of 1440px the picture column is 504px, the portrait field goes down to the first picture, a row is at least 420px high, and the text column starts at 304px. "Eugenius", "Works" and the status words stand in the left column. The name of a work stands in the text column, above its description.
- **Below 66.25rem:** one column. The portrait comes first, then the text. In a row the picture comes first, then name, status and description. Pictures are 6:5 and go from edge to edge.
- **The logo.** "Eugenius" stays large at the top of the window when the page scrolls. "Works" comes up in the same size and stops right below it. Only at that moment both words become the logo, in 0.41 seconds: they get smaller and move right, and the six bars of the icon grow in the space at the left, three from the top and three from the bottom. Scrolling back reverses it. A visitor who asked for reduced motion gets the logo at once. The logo is 120px wide in a window of 1440px and 105px on a phone. From 66.25rem it stands in the left column only, without a bar. Below that it has a white bar with a 1px hairline.
- **The footer** holds all links. The copyright line stands on ink under the pictures.
- **Stand-in:** the ink field is the place of the portrait.

**The reading column.** 36rem wide at most, flush left. Blocks are 1em apart. Sections of the legal pages are 3rem apart. Long URLs wrap at any width. The contact form, its notices and its intro text use the same 36rem width.

**The works table.** Full page width. Left column 16rem with 2rem padding at the right: name and status word. Right column: the full description, 44rem wide at most. At 40rem and below, each row stacks: name, status, then description.

**Images.** A work `cover` stands in the reading column above the description. A post `cover` stands under the post head at 36rem. Images in a post body are limited to the column width.

**Breakpoints:** 40rem (table rows stack, pager stacks) and `pointer: coarse` (small link targets grow from 36px to 44px).

**Print.** The print style removes the navigation, the contact form, the footer links and the pager, and prints external link addresses after the link text.

## Elevation & Depth

The system is flat. There are no shadows, no blur, no layers and no tonal steps. A state change swaps ink and paper. It never lifts an element.

### Named Rules
**The Flat Paper Rule.** Nothing stands above the paper, except the logo of the landing page, which covers the text that scrolls under it. Separation comes from a hairline or from white space, not from depth.

**The No Motion Rule.** Nothing moves, except the two words of the landing page when they become the logo. There is no other transition, no animation, no page transition and no smooth scrolling. A state changes at once.

## Shapes

All corners are square (radius 0). The interface has no circle and no rounded form. Pictures are free. Two tests enforce this on the build output: no `border-radius` other than 0, and no `<circle>` element outside of the pictures.

Two line types exist:
- **1px solid ink:** the hairlines of the table and the post list, the pager rule, the footer rule, the field borders, the notice border, the code block border, the quote rule, the link underline.
- **2px solid ink:** the focus outline, with a 3px offset.

Hairlines divide rows. They do not enclose content. Only form fields, notices and code blocks have a box.

### Named Rules
**The Square Rule.** No rounded corner and no circle, in CSS or in SVG. The tests fail the build when one appears.

**The No Inline Style Rule.** The built HTML has no `style` attribute. All styling is in the stylesheet. A test enforces this. The scripts also change classes only.

**The No Dots Rule.** No dot of any kind. Lists in a post body use a dash marker (`list-style-type: "–  "`), not a round bullet. Separators in a line of text are commas, not middle dots.

## Components

### Display Word
One word at the left edge in the display role. It is a heading (`h1`). It names the section or the page and does nothing else. It is not a link.

### Links
- **Rest:** ink text, 1px underline, 0.2em offset.
- **Hover:** ink background, paper text, at once. No transition.
- **Focus:** 2px ink outline, 3px offset.
- No separate pressed state is built.

### Running Head
Every page except the landing page has it. The wordmark stands at the top left: the two words "Eugenius" and "Works", weight 600, 1rem, with a 0.3em gap and no separator. Each word is a link to its landing section. The links have no underline and a minimum height of 36px (44px on touch screens). Nothing else is in the head.

### Work Row (landing page)
A hairline above the text, then the name as an underlined link, the status word, the full description, and the picture. The link of the name also covers the picture. The pictures are flat drawings on a 12 × 10 grid in `src/assets/works/`.

### Works Table
On `/works/`. A real table with visually hidden column heads ("Work", "Description").
- A 1px ink hairline above the table and between the rows. The last row has no rule below it: the footer rule closes the page. Cell padding 1.25rem above and below. Text aligns to the top.
- **Left cell:** the name of the work as a link, weight 600, no underline at rest. Under it the status word in fine print.
- **Right cell:** the full description in body text.
- **Hover:** only the name is a link. It inverts and gets an underline. The row itself has no hover state.

### Post List
A list in the same ruled form: a hairline above and between the items, none under the last item, 1.25rem padding. Each item is the post title (600, body size, underlined link) and the date in fine print. On a post page the date, the tags and the reading time ("4 min read") stand in one line with commas between them. After the post text stands one line of fine print with the share links (X, LinkedIn, Email), with commas between them. The links are plain links without a script. An empty blog shows the line "No posts yet." and the footer shows no blog link.

### Work Page
The display word is the title of the work in the long display role, with the status word in fine print 0.5rem below it. Then the description and the optional body in the reading column. Then one line of fine print with the links (Website, Repository, Send a note), with commas between them. The pager closes the page.

### Pager
Fine print above a 1px hairline: previous work at the left, "All works" in the center, next work at the right. Plain underlined links, minimum height 36px. At 40rem and below the three links stack at the left edge. A post has one link, "All posts".

### Contact Form
The form is on `/contact/` only. The intro sentence above it is body text, 36rem wide. The form is 36rem wide, 2rem below the intro.
- **Fields:** a fine-print label above each field. The field is a plain box: 1px ink border, paper background, padding 0.5rem 0.65rem, body type. Fields are 1.25rem apart.
- **Textarea:** the same box. It is at least six lines high, grows with the content and cannot be resized by hand. A browser without `field-sizing` cannot grow it, so there it can be resized vertically.
- **Focus:** the 2px ink outline with 3px offset.
- **Invalid:** only after the visitor touched the field (`:user-invalid`): a second 1px ink line inside the border, and the label adds "– check this field" in weight 600. A fine-print line "All fields are required." stands above the form.
- **Notice:** success, failure and busy use the same form, a 1px ink box with padding 0.6rem 0.9rem. The words carry the meaning. After a successful send the notice replaces the form. The script shows it with a class, not with an inline style. The form works without JavaScript.

### Button
- **Shape:** square, 1px ink border, minimum height 44px, padding 0.6rem 1.5rem, weight 600.
- **Rest:** solid ink with paper text.
- **Hover:** paper with ink text.
- **Disabled:** stays solid ink with paper text. The cursor shows progress and the label changes to "Sending…". It never turns gray.

### Fine-Print Footer
A 1px hairline, then two rows of fine-print links (the site, then legal and social), then the copyright line. Links have a minimum height of 36px (44px on touch screens), 8px of side padding for the hit area, and wrap with a 1.25rem gap.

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
- **Do** start each page with one display word at the left edge, and set everything else as normal text.
- **Do** keep all content on the one left axis.
- **Do** write the status of a work as a word in fine print.
- **Do** rule lists with 1px ink hairlines and keep all corners square.
- **Do** give keyboard focus the 2px ink outline with 3px offset.
- **Do** set long text in the 36rem column.
- **Do** keep the disabled button solid ink, and tell the visitor about the state with the label and the cursor.

### Don't:
- **Don't** add gray, opacity, a tint, a gradient or a shadow. An element is ink or paper.
- **Don't** add a second typeface to the interface. The monospace stack is for code in post bodies only.
- **Don't** round a corner or draw a circle. The tests fail.
- **Don't** write a `style` attribute into the markup. The tests fail.
- **Don't** add a second large element to a section or a page.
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
