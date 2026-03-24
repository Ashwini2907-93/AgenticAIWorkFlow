# 🚀 End-to-End Agentic QA Workflow (MCP Runnable Prompts Document)

---

## 📌 Overview

This document provides a complete **End-to-End QA Workflow** using **MCP + Playwright + AI Agents**.

You can directly use these prompts inside your MCP-enabled environment (e.g., VS Code) to execute an autonomous QA process.

---

## 🟣 STEP 1: Read User Story

### Prompt

```
I want to start a new testing workflow.

Please read the user story from:
user-stories/SCRUM-101-ecommerce-checkout.md

Tasks:
1. Summarize the user story
2. Extract all acceptance criteria (AC1–AC5)
3. Identify testing scope
4. Extract application URL and credentials
5. List key features to test

Output format:
- Summary
- Acceptance Criteria List
- Test Scope
- Test Data (URL + credentials)
- Features to Test
```

---

## 🟣 STEP 2: Create Test Plan

### Prompt

```
Based on the user story SCRUM-101 that we just reviewed, use the playwright-test-planner agent to create a complete test plan.

Tasks:
1. Read application URL and test credentials
2. Explore the application flow (login → cart → checkout → overview → confirmation)

3. Create a comprehensive test plan covering:
- Happy path scenarios
- Negative scenarios (empty fields, invalid data)
- Edge cases and boundary conditions
- Navigation tests (cancel, back button)
- UI validation (fields, buttons, messages)
- Validation checks (price, tax, total)
- Business rules validation

4. Include:
- Clear test case titles
- Step-by-step instructions
- Expected results
- Test data

5. Save the test plan as:
specs/saucedemo-checkout-test-plan.md
```

---

## 🟣 STEP 3: Perform Exploratory Testing

### Prompt

```
Now I need to perform manual exploratory testing using Playwright MCP browser tools.

Please read the test plan from:
specs/saucedemo-checkout-test-plan.md

Then execute the test scenarios defined in that plan:

1. Use Playwright browser tools to manually execute each test scenario
2. Follow step-by-step instructions in each test case
3. Verify expected results match actual results
4. Take screenshots at key steps and error states
5. Document your findings:
   - Test execution results for each scenario
   - Any UI inconsistencies or unexpected behaviors
   - Missing validations or bugs discovered
   - Screenshots as evidence
```

---

## 🟣 STEP 4: Generate Automation Scripts

### Prompt

```
Now I need to create automated test scripts using the playwright-test-generator agent.

Please review:
1. Test plan from: specs/saucedemo-checkout-test-plan.md
2. Exploratory testing results from Step 3

Using insights from manual testing:
- Use stable element selectors discovered during testing
- Apply strategies and UI behavior understanding
- Incorporate fixes for UI quirks

Generate Playwright JavaScript automation scripts:

1. Create scripts for each test scenario
2. Organize scripts into:
   tests/saucedemo-checkout/
3. Use clear test case names
4. Use reliable selectors and assertions

Requirements:
- Follow Playwright best practices
- Use expect() assertions
- Add proper waits where needed
- Include beforeEach / afterEach hooks
- Support multiple browsers (Chromium, Firefox, WebKit)
```

---

## 🟣 STEP 5: Execute & Heal Automation Tests

### Prompt

```
Now execute the generated automation scripts and heal failures using the playwright-test-healer agent.

1. Run all automation scripts from:
   tests/saucedemo-checkout/

2. Identify failing tests

3. For each failure:
   - Analyze selector issues, timing issues, assertions
   - Fix selectors or add waits
   - Update the test script

4. Re-run tests after fixes
5. Repeat until all tests pass

6. Document:
   - Initial pass/fail count
   - Healing actions performed
   - Final results after healing
```

---

## 🟣 STEP 6: Generate Test Report

### Prompt

```
Now generate a comprehensive test execution report.

Include results from:
- Manual testing
- Automation scripts
- Execution & healing

Structure report as:
test-results/SCRUM-101-checkout-test-report.md

Include:
- Executive Summary
- Manual Testing Results
- Automation Results
- Defect Log
- Test Coverage Analysis
- Recommendations
```

---

## 🟣 STEP 7: Commit to Git Repository

### Prompt

```
Now commit all QA artifacts to the Git repository using GitHub MCP agent.

Steps:
1. Initialize Git repository (if not already initialized)
2. Stage all files
3. Create commit:

"feat(tests): Add complete test suite for SCRUM-101 checkout workflow"

4. Push all changes to the repository
```

---

## 🧠 Final Workflow Summary

```
Step 1 → Read User Story
Step 2 → Create Test Plan
Step 3 → Exploratory Testing
Step 4 → Generate Automation Scripts
Step 5 → Execute & Heal Tests
Step 6 → Generate Report
Step 7 → Commit to Git
```

---





