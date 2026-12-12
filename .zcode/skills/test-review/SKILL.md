---
name: test-review
description: Review existing tests and identify missing test cases
argument-hint: "[file path]"
disable-model-invocation: true
---

Review the test file specified in $ARGUMENTS.

Follow the project conventions from AGENTS.md.

Analyze:
1. What functionality is currently tested.
2. Which edge cases are missing.
3. Whether tests cover important user interactions.
4. Whether existing tests are reliable and independent.
5. What additional tests should be added.

Provide:
- A short summary of existing coverage.
- A list of missing test cases.
- Concrete recommendations with code examples.

Do not modify any files.
Do not disable or skip existing tests.