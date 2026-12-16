# Chapter 19: The Agentic Publishing Pipeline — Companion Code

**Book:** Agentic Development: The Complete Guide to AI-Assisted Coding with Claude, Cursor, and Beyond (Second Edition)

## About This Chapter

Chapter 19 is a new chapter in the Second Edition describing how this book was produced using agentic development methodology — parallel AI agents, multi-stage pipelines, and standards-as-design-systems.

## Code Examples

The publishing pipeline described in this chapter was implemented using:
- Pandoc build scripts (see `../export/build-manuscript.sh`)
- Parallel agent coordination via Claude Code sessions
- 5-criteria review methodology
- Fact-checking automation

The pipeline is the book's own build system rather than extracted code examples.

## Key Concepts

- 7-stage publishing pipeline (Manuscript → Review → Fact-Check → Cover → Build → Export → Publish)
- Parallel agent writing with non-overlapping scopes
- 5-criteria review pass (Voice, Accuracy, Flow, Placeholders, Tightening)
- Standards-as-design-systems methodology
- Multi-format build automation (EPUB, KDP PDF, HTML, DOCX)
