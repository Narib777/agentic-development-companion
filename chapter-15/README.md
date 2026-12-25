# Chapter 15: Building Project-Specific Agentic Systems

Companion code for Chapter 15 of *Agentic Development: The Complete Guide to AI-Assisted Coding* (2nd Edition).

## Contents

| File | Description |
|------|-------------|
| `SYSTEM_MAP.md` | Complete architecture documentation template (ARIA iOS example) |
| `TOOL_REGISTRY.md` | Task-to-tool mapping registry with development, debugging, and deployment patterns |
| `FEATURE_PLANNING_TEMPLATE.md` | Structured planning template for complex features |
| `SAFETY_GUARDRAILS.md` | Safety boundary definitions for autonomous AI operations |
| `BUSINESS_CASE_TEMPLATE.md` | Investment proposal template with ROI worksheet |
| `CLAUDE_MD_EXCERPT.md` | Example project-specific CLAUDE.md configuration |
| `AIOperationLog.swift` | Audit trail data structure for regulated environments |

## How to Use

These files serve as starting templates. Copy them into your project's `context/` directory and customize for your specific architecture, tools, and constraints.

To copy them without replacing files you already have, run this from this directory:

Change the PROJECT line to your own folder first.

```bash
PROJECT=/path/to/your/project
if [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
  mkdir -p "$PROJECT/context"
  for f in SYSTEM_MAP.md TOOL_REGISTRY.md FEATURE_PLANNING_TEMPLATE.md SAFETY_GUARDRAILS.md \
    BUSINESS_CASE_TEMPLATE.md CLAUDE_MD_EXCERPT.md AIOperationLog.swift; do
    if [ -e "$PROJECT/context/$f" ]; then echo "$PROJECT/context/$f exists: merge by hand"; else cp "$f" "$PROJECT/context/$f"; fi
  done
else
  echo "Nothing done: set PROJECT to an existing folder first"
fi
```

### Quick Start

1. **Start with SYSTEM_MAP.md** -- Document your project's architecture for AI consumption
2. **Create TOOL_REGISTRY.md** -- Map your common tasks to the right tools and patterns
3. **Define SAFETY_GUARDRAILS.md** -- Establish boundaries for autonomous operations
4. **Build your business case** -- Use BUSINESS_CASE_TEMPLATE.md to justify the investment

### Customization Guide

- Replace ARIA-specific references with your project details
- Add your team's specific patterns, conventions, and prohibited practices
- Update compliance sections for your industry's regulatory requirements
- Adjust ROI formulas based on your team size and hourly rates

## Related Chapters

- **Chapter 3:** Context Management Fundamentals (CLAUDE.md basics)
- **Chapter 12:** Multi-Project Coordination (cross-project context)
- **Chapter 16:** Team Adoption and Scaling (rolling out to your team)
