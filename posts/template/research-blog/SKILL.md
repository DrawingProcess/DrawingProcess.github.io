---
name: research-blog
description: Create or update research posts for DrawingProcess.github.io, including Korean technical terminology review, using its dated post folders and comparison-table template.
---

# DrawingProcess research blog

Use this repository's existing typography, colors, navigation, and research-note styles.
The canonical template is index.html beside this file.

## Repository workflow

1. Read the working-tree status and current branch. Work and commit on master. When the tree is clean, switch to master if needed. Preserve existing uncommitted work and resolve branch constraints before editing.
2. Check current master content before changing posts.html. Preserve every existing post, its title, and its current path.
3. Create each post at posts/YYMMDD_<title>/index.html using its publication date. Use a concise lowercase hyphenated title, for example posts/261127_agentic-robotics-corl-2026/index.html.
   When the user specifies a future publication date, use that date for the folder, visible publication date, machine-readable date, and Posts ordering. Commit the finished article normally; do not add “게재 예정”, “scheduled”, or equivalent pending-publication labels to the article, Posts card, or commit message solely because the requested date is in the future. Keep an actual research cutoff date distinct from the publication date when relevant.
4. Copy the template into that folder. The template lives three levels below the repository root and uses ../../../ root links. A published article lives two levels below the root and must use ../../ root links.
5. Choose relevant source images when available. When no suitable image exists, generate a thumbnail from the article's content following the image workflow below. Store article images under the post's asset/ directory and reference them as asset/<filename>.
6. Update posts.html with a full-card link and its thumbnail. Sort all cards by time datetime descending so the newest publication appears first. Give every card unique IDs and matching ARIA references.
   Always display card dates in English as Month D, YYYY (for example, November 29, 2026), regardless of the article language. Keep the time element's datetime attribute in ISO YYYY-MM-DD format; article-body dates may follow the article language.
7. Check relative resources, fragment links, mobile table scrolling, keyboard access, and the card's destination. Commit the verified changes locally on master. Push or create a PR only when the user requests it.

## Article structure

Write in English unless the user specifies another language.
Include a title, publication date, concise introduction, and linked table of contents.
Use a comparison table covering representative tasks, the role in robot learning, research significance, and the scope of experimental evidence.
Follow with method details, inputs and outputs, learning data or objectives, evaluation conditions, limitations, and concrete research implications.
State the robot, task, metric, trial count, baseline, and intervention setting when available. Distinguish incompatible scores and results from different experimental setups.
Link primary sources at paragraph ends. For videos, link timestamps and distinguish supplied summaries from verified transcripts.
Keep reported findings and your own analysis identifiable. Attribute images and provide dimensions and useful alt text.
Replace all bracketed fields and both visible and machine-readable dates.

## Editorial voice

For Korean technical posts, keep widely used field terms in their familiar English form when a literal Korean translation would obscure meaning (for example, action chunk, fine-tuning, baseline, backdrivability, and flow matching). Explain unfamiliar terms naturally in Korean on first use, then use a consistent form. Preserve natural, established Korean such as 강화학습, 확률, and 손실 함수 where it reads clearly. Choose by context: a stereo camera baseline and a model baseline may need different explanations. Do not mechanically replace everyday words, code, equations, quoted text, references, or source-specific terminology. When revising existing posts, inspect surrounding meaning, preserve factual claims and links, and check titles, captions, and lists for consistency.

Avoid an AI-slop appearance: write concrete, source-grounded explanations rather than generic praise, inflated claims, repeated conclusions, or formulaic introductions. Use natural prose in the requested language. Let headings describe the actual question or mechanism; vary the structure when the material calls for it instead of filling an identical checklist for every topic. Explain equations with symbols, assumptions, and a worked example where useful. Separate source content from added interpretation, and state source gaps rather than inventing missing details. Do not invent personal experiences or use excessive bold text, decorative emoji, or promotional language.

Lead with the subject and develop a continuous explanation: problem, mechanism, evidence, and implications. Titles, introductions, and headings should tell readers about the research, not about the act of reading, comparing, checking, or writing the article. Avoid opening sections such as “aligning the dates of the sources,” source-comparison bookkeeping, and repeated “this article checked / does not claim” statements. Retain a historical timeline only when the sequence itself explains a technical change.

Keep routine source dates, retrieval cutoffs, version notes, counting methods, and verification process in concise endnotes or a collapsed source note. Keep a qualification beside the result when it changes its meaning: evaluation split, trial count, timing denominator, human intervention, recovery rules, or a material source gap. Do not remove these conditions merely to shorten the prose. Distinguish proposed experiments with a short label rather than repeatedly explaining that they are the writer's additions.

Before publishing, read the main text straight through without its reference notes. Remove or relocate paragraphs that only narrate the writing process, repeat a caveat, or interrupt the conceptual progression. Keep citations close to factual claims, but use short, recognizable link labels in the body and full bibliographic detail at the end.

For a lecture series, create one Posts entry linking to an overview and one internal page per lecture. Preserve the lecture order, provide overview/previous/next navigation, cite the matching transcript and handout, and identify duplicate or incomplete transcripts explicitly. Adapt the research-comparison structure to the course rather than forcing paper metrics onto lecture notes.

## Posts card thumbnails

Base the thumbnail brief on the finished article's central question, representative task, and main technical idea. Choose a concrete visual that helps readers recognize the topic.
Use a relevant official photo or figure when available and suitable for the thumbnail. If no suitable image exists, use the imagegen skill and its built-in image generation tool to create an article-specific illustration.
Use a 16:9 composition with the important subject visible when reduced to a small Posts card. Match the site's restrained visual style. Avoid tiny text and decorative labels.
Save the selected generated image inside the article's asset/ directory, for example asset/thumbnail.png. Add an img.post-thumbnail inside that article's card in the root posts.html, with src="posts/YYMMDD_<title>/asset/thumbnail.png".
This thumbnail workflow targets posts.html. Add images to the article body only when separately requested.
Keep a source attribution or generation note in an HTML comment beside the card image. Do not present generated images as experiment photographs, measured charts, or official project figures.
Provide accurate alt text and explicit dimensions. A redundant thumbnail inside an already named card link may use empty alt text.
Verify the saved image loads from posts.html, its crop remains meaningful on mobile, and clicking the thumbnail opens the corresponding article.

## Existing references

- Robot learning comparison at ../../261113_robot-learning/index.html
- Worked agentic robotics post at ../../261127_agentic-robotics-corl-2026/index.html
- Additional usage notes in README.md
