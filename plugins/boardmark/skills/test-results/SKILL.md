---
description: Send test results to a BoardMark test run, after the user has seen them.
argument-hint: "[test run, for example T-7]"
disable-model-invocation: true
---

Send test results to BoardMark: $ARGUMENTS

1. Find the test board and the run with `get_test_run`. With no run given, ask for one, or offer to open one with `start_test_run`.
2. Read the cases with `list_test_cases`. Match an automated test by its `automation_id`, a manual one by its card key.
3. Take results only from test output you have seen in this session, or from what the user tells you. A test that did not run is `not_run`, never `pass`.
4. **Show the user a table first**: case, result, note. Also list the tests that match no case. Wait for a clear yes.
5. Send them with `report_test_results`, at most 200 per call.
6. Say how many were sent and which failed. Offer to create a bug card for each failure; create none without a yes. Leave the run open: closing it is the user's choice.
