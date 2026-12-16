# Agent Mode Recovery Protocol

## Step 1: Stop immediately
STOP all current operations. Don't make any more changes.

## Step 2: Assess the damage
Show me a complete list of all files you've modified or created
since we started. Don't change anything else.

## Step 3: Review changes (run in terminal)
```bash
# See all uncommitted changes
git status
git diff

# If changes are extensive
git diff --stat
```

## Step 4: Decide on recovery approach

| Situation | Recovery |
|-----------|----------|
| Few files, minor issues | Manual fixes |
| Many files, salvageable work | Selective revert with `git checkout -- <file>` |
| Fundamental problems | Full revert with `git checkout .` |
| Some good, some bad | `git stash`, then selective apply |

## Step 5: Prevent recurrence
After recovery, identify what went wrong:
- Was the task specification too vague?
- Should you have used supervised mode?
- Were guardrails missing from your configuration?
- Does your CLAUDE.md need clearer constraints?
