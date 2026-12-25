# Chapter 12: Multi-Project Workflows - Companion Code

Code examples, templates, and configuration files extracted from Chapter 12 of *Agentic Development: The Complete Guide to AI-Assisted Coding* (Second Edition).

## Files

| File | Description |
|------|-------------|
| `01-workspace-structure.txt` | Typical multi-project workspace directory layout |
| `02-coordination-failure-analysis.txt` | Anatomy of a coordination failure -- failure points diagram |
| `03-coordination-fix-timeline.txt` | What proper coordination looks like -- fixed timeline |
| `04-coordination-system-diagram.txt` | Four components of cross-project coordination |
| `05-cross-project-coordination.md` | Complete CROSS_PROJECT_COORDINATION.md template |
| `06-project-claude-md-reference.md` | CLAUDE.md section for referencing the coordination file |
| `07-session-start-prompt.txt` | Session start prompt with cross-project awareness |
| `08-dependency-check-prompt.txt` | Pre-implementation dependency check prompt |
| `09-dependency-check-response.txt` | Example AI response to dependency check |
| `10-handoff-prompt.txt` | Cross-project handoff prompt template |
| `11-active-coordination-session.md` | Active parallel session coordination template |
| `12-workspace-settings.json` | Workspace-level AI configuration settings |
| `13-error-handling-pattern-backend.ts` | Shared error handling pattern (TypeScript backend) |
| `14-error-handling-pattern-mobile.swift` | Shared error handling pattern (Swift mobile) |
| `15-patterns-directory-structure.txt` | Shared patterns directory layout |
| `16-pattern-template.md` | Pattern documentation template |
| `17-adr-template.md` | Architecture Decision Record (ADR) template |
| `18-adr-registry.md` | ADR registry table template |
| `19-pattern-enforcement-context.md` | CLAUDE.md section for pattern enforcement |
| `20-dependencies-section.md` | Dependency tracking section template |
| `21-api-contract.md` | API contract documentation template |
| `22-breaking-change-protocol.md` | Breaking change protocol and tracking template |
| `23-enterprise-workspace-structure.txt` | Enterprise-scale domain-based coordination structure |
| `24-migration-status-template.md` | Service migration phase tracking template |
| `25-enterprise-claude-md-reference.md` | Enterprise CLAUDE.md with domain coordination references |
| `26-breaking-change-enterprise.md` | Enterprise breaking change with consumer acknowledgments |

## Usage

These files are reference implementations. The chapter's "Put It Into Practice" prompts will generate versions customized to your specific projects, team size, and coordination needs.

To get started quickly:
1. Copy `05-cross-project-coordination.md` to your workspace root and customize for your projects
2. Append `06-project-claude-md-reference.md` to each project's CLAUDE.md
3. Use `07-session-start-prompt.txt` as your session start template
4. Adapt `22-breaking-change-protocol.md` for your team's change management process

Run these from this directory (repeat the last line for each project):

Change the WORKSPACE_ROOT and PROJECT lines to your own folders first.

```bash
WORKSPACE_ROOT=/path/to/your/workspace
PROJECT=/path/to/your/project
if [ -n "$WORKSPACE_ROOT" ] && [ -d "$WORKSPACE_ROOT" ] && [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
  if [ -e "$WORKSPACE_ROOT/CROSS_PROJECT_COORDINATION.md" ]; then echo "$WORKSPACE_ROOT/CROSS_PROJECT_COORDINATION.md exists: merge by hand"; else cp 05-cross-project-coordination.md "$WORKSPACE_ROOT/CROSS_PROJECT_COORDINATION.md"; fi
  { echo; cat 06-project-claude-md-reference.md; } >> "$PROJECT/CLAUDE.md"
else
  echo "Nothing done: set WORKSPACE_ROOT and PROJECT to an existing folder first"
fi
```

## Related Chapters

- **Chapter 3:** The Context Management System (CLAUDE.md foundations)
- **Chapter 4:** Persistent Knowledge and Memories (session continuity)
- **Chapter 13:** Cloud Infrastructure with AI (cross-project infrastructure)
- **Chapter 14:** CI/CD Integration (automated cross-project pipelines)

## License

Code examples are provided under the MIT License.
