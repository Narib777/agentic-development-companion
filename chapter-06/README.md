# Chapter 6: Technical Debt Management

Companion code for Chapter 6 of *Agentic Development* (Second Edition).

This directory contains the scripts, templates, and configuration files for building a complete technical debt management system. Use the "Put It Into Practice" prompts at the end of Chapter 6 to customize these for your project.

## Files

**These files are not included in this repository.** The list below is what the chapter describes.

| File | Description |
|------|-------------|
| `quick-capture-debt.sh` | Shell script for instant debt capture (30-second rule) with unique ID generation |
| `scan-technical-debt.sh` | Automated debt scanning script that checks for large files, untracked TODOs, debug statements, and language-specific issues |
| `TECHNICAL_DEBT-template.md` | Complete debt registry template with priority summary, P0-P3 sections, and resolution log |
| `sprint-planning-checklist.md` | Sprint planning debt review checklist with capacity allocation guide |
| `definition-of-done.md` | Definition of Done template that includes debt management criteria |
| `debt-scan-ci.yml` | GitHub Actions workflow for weekly automated debt scanning |
| `crontab-entry.sh` | Local cron job configuration for scheduled scanning |
| `priority-definitions.md` | P0-P3 priority definitions with assignment criteria and SLA reference |

## Usage

Use the chapter's prompts to create your own versions.

## License

Code examples are provided under the MIT License.
