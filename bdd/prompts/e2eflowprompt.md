# Playwright Multi-Agent E2E Automation

**Pipeline:** JIRA -> Test Plan -> Scripts -> Execute/Heal -> Report -> JIRA Update -> Git Push -> Dashboard

⚠️ **MANDATORY: Execute ALL 8 steps in sequence. Step 8 (Dashboard Launch) is NON-NEGOTIABLE - must run after Step 7 unless prior step fails with blocking error.**

Carry **Story ID (X)** (e.g., `SCRUM-13`) across all steps.

---

## Step 1: Read User Story

⚠️ **CRITICAL - NEVER create new Stories in JIRA. ONLY fetch existing Stories.**

Fetch JIRA: Work Type = "Story" AND Status = "To Do".
- Only "Story" type (skip Epics/Tasks/Bugs)
- NEVER create new Stories in JIRA - only fetch existing ones
- No match -> stop and notify user (no "To Do" Stories available)
- Pick recent Story without `story/userStory{Story-ID}.md` (e.g., `userStorySCRUM-16.md`)
- Create `story/userStory{Story-ID}.md` with: title, description, acceptance criteria, app URL, credentials
- **CRITICAL - Verbatim Copy Rule:** Copy ALL acceptance criteria text **exactly as written** in JIRA - do NOT paraphrase, summarize, or omit any words, names, values, or quoted strings. If the AC says `"Thank you for your order John Smith"`, write exactly `"Thank you for your order John Smith"` - never shorten to `"Thank you for your order"`.
---

## Step 2: Create Test Plan
**Agent:** `playwright-test-planner` | **Source:** `story/userStory{Story-ID}.md` | **Output:** `testPlan/test-plan{Story-ID}.md` (e.g., `test-planDEV-16.md`)

- If exists -> skip to Step 3
- **STORY-EXACT Rule:** Derive test cases **only** from the acceptance criteria in `story/userStory{Story-ID}.md` - do NOT infer, invent, or add scenarios not explicitly stated in the story.
- **STRICTLY 1 Positive + 1 BASIC Negative** test case
- **Negative must be:** Simple, ONE validation (missing field/invalid login), no complex flows, quick execution
- Include: Test Case ID, Steps, Expected/Actual Result

---

## Step 3: Generate Playwright Scripts (JavaScript)

Agent: `playwright-test-generator` | Source: `testPlan/test-plan{Story-ID}.md`

Generate (skip if exists): `tests/automationScript/{Story-ID}_TC_001_positive.spec.js`, `{Story-ID}_TC_002_negative.spec.js`

Negative: ONE invalid action + assert error (e.g., wrong password, blank field)

Structure: `tests/config/env.js` (URLs), `data/{Story-ID}_testData.js` (no hardcode), `fixtures/appFixtures.js` (inject page objects), `pages/{PageName}Page.js` (locators +methods), `automationScript/{Story-ID}*.js` (specs)

⚠️ CRITICAL - Pre-Generation Scan (MANDATORY):
Read ALL `tests/pages/`, `tests/fixtures/appFixtures.js`, `tests/config/env.js`, `tests/data/*.js` to identify existing page objects/methods/fixtures/config. ONLY create new if required methods don't exist. MUST update fixtures if new page objects created.

⚠️ CRITICAL - POM Rules (STRICT):
- Specs MUST call page object methods (e.g., `loginPage.login(user, pass)`), NEVER `page.locator()` / `page.getByRole()` / `page.getByText()` in specs
- Specs: navigation + method calls + `expect()` assertions ONLY
- Use fixtures `{ test }` with injected page objects, NEVER `new Page(page)`
- Selectors in POM: `data-testid` > `getByRole` > `getByLabel` > CSS/XPath
- Validation messages IMMUTABLE (verbatim from test plan to testData.js)
- URLs in `config/env.js`, data in `data/{Story-ID}_testData.js`, secrets in `.env`
- Reuse existing page objects/methods first

✅ `await loginPage.login(username, password);` | ❌ `await page.locator('[data-testid="username"]').fill(username);`

## Step 4: Execute & Heal Test Cases

Agent: `playwright-test-generator` (missing scripts), `playwright-test-healer` (failures)

Generate missing scripts from `testPlan/test-plan{X}.md` -> save to `tests/automationScript/` (no overwrite).
Run: `npx playwright test tests/automationScript/<spec-file(s)>`

⚠️ CRITICAL - NEVER pass `--reporter` on CLI (breaks merge-reporter.js and results.json update).

Healing: Max 3 attempts. After 3 -> "Could not be healed", proceed. Data/AC mismatch -> unfixable after attempt 1, log bug.

⚠️ Healer MAY change: Spec files (selectors, waitFor, navigation, `await`), page classes (locators, methods).
⚠️ Healer MUST NOT change: `tests/data/*_testData.js` (validation messages IMMUTABLE), `tests/config/env.js`, `testPlan/`, `story/`, spec names, assertion strings.

🚨 **ABSOLUTE RULE - TEST DATA IS SACRED:**
- **NEVER MODIFY `tests/data/*_testData.js` FILES DURING HEALING - NO EXCEPTIONS**
- If AC says `"Thank you John Smith"` but app shows `"Thank you"` -> **LOG BUG + LET TEST FAIL**
- **DO NOT "heal" by changing test data to match actual behavior**
- Test data represents expected behavior from AC - changing it hides bugs
- If test fails due to wrong expected value -> it's an AC mismatch -> log JIRA bug -> proceed with FAILED status
- **Changing test data to make tests pass is STRICTLY FORBIDDEN**

AC Mismatch Detection:
- Test failure where expected value (from AC) != actual value (from app)
- Examples: wrong message text, missing personalization, incorrect validation text

- **Do NOT re-run test after logging bug** - keep FAILED status in report

JIRA Bug - Unhealed (after 3 attempts):
- Summary: `[BUG] {Story ID} - {TC ID} failed after 3 heal attempts: <test title>`
- Type: Bug | Priority: High | Labels: `automation-failure`
- Description: "Test {TC ID} for story {Story ID} could not be healed. **Title:** <title> **Script:** tests/automationScript/{filename} **Error:** <error> **Attempts:** 3 **Status:** Could not be healed. Auto-logged by pipeline."
- Link to Story, record Bug ID in report, check duplicates.

JIRA Bug - AC Mismatch:
- Summary: `[BUG] {Story ID} - AC vs App mismatch: <description>`
- Type: Bug | Priority: Medium | Labels: `ac-mismatch`, `automation-detected`
- Description: "AC/App discrepancy for {Story ID}. **AC Expected:** <verbatim from AC> **Actual Behavior:** <what app shows> **TC:** {TC ID} **Script:** tests/automationScript/{filename} **Status:** Test FAILED (not healed). AC needs product review. Auto-logged by pipeline."
- Link to Story, record in report, add `🐞 Bug logged: {Bug ID}` to Step 6 comment, check duplicates.
- **CRITICAL:** After logging AC mismatch bug, do NOT modify test data, do NOT re-run test - proceed with test status as FAILED.

---

## Step 5: Generate Test Report

Save at: `reports/test-report{StoryID}.md` (e.g., `reports/test-reportDEV-35.md`).

Rules:
- NEVER overwrite other stories' report files - each story has its own permanent report.
- If this story's report already exists -> overwrite only that file (idempotent re-run).
- No duplicate test cases - each TC ID appears once. Show only the final passing result for healed tests.
- If automation was not executed, mark Automation Test Summary as "Not executed".

Report must include:
- Manual Test Summary: Total / Positive / Negative counts.
- Automation Test Summary: Total Executed / Passed / Failed / Healed & Re-Passed counts.
- Per-test detail: status, duration, heal attempts, browser.

---

## Step 6: Update JIRA Story to "Done" + Add Comment

Transition Story {X} "To Do" -> "Done" via JIRA MCP. Only Stories (not Epics/Tasks/Bugs/Sub-tasks). If fails -> notify with error, no retry.

Add comment (pull numbers from `reports/test-report{X}.md`, no per-test details):

✅ Automation Complete | {Story ID}

📋 Manual Test Summary
Total: {N} | ✅ Positive: {N} | ❌ Negative: {N}

🤖 Automation Test Summary
Executed: {N} | ✅ Passed: {N} | ❌ Failed: {N} | 🩹 Healed: {N}

Browsers: Chromium, Firefox, WebKit
Report: reports/test-report{X}.md
```
If bug logged, append: `🐞 Bug logged: {Bug ID}`. If no bugs -> omit.

---

## Step 7: Commit and Push All Artifacts

1. Stage all new and modified pipeline files: `git add -A`
2. Commit: `git commit -m "feat({X}): add automated test artifacts for story {X} - <story title>"`
3. Push: `git push origin <current-branch>`
4. Confirm success. If push fails -> notify the user; do NOT force push.

Rules:
- Never commit secrets, credentials, or `.env` files.
- Only commit files generated as part of this pipeline run.
- If nothing changed -> notify the user and skip.
