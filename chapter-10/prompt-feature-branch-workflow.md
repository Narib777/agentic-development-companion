# Feature Branch Workflow Prompt Template
# Combines sequential, conditional, and retry patterns

Create and implement a feature branch for user profile avatars:

SETUP:
1. Create branch 'feature/user-avatars' from main
2. Verify you're on the new branch

IMPLEMENTATION (sequential):
3. Create AvatarService with upload, resize, and retrieve methods
4. Add avatar_url field to User model
5. Create AvatarUploadView component
6. Update ProfileView to display avatars
7. Write unit tests (aim for 80% coverage on new code)

VERIFICATION (conditional with retry):
8. Run all tests
   - If all pass: Continue to step 9
   - If tests fail: Analyze and fix, retry up to 3 times
   - If still failing after 3 retries: STOP and report

COMPLETION:
9. Run linter and auto-fix any issues
10. Format code with prettier
11. Create commit with message: 'feat: add user profile avatar support'
12. Report summary of all changes, ready for PR

Throughout: Report progress after each major step.
