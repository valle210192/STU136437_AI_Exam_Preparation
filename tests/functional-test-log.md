# Functional and Security Test Log

**Project:** Vali, AI-enhanced AZ-900 exam preparation platform (STU136437)
**Scope:** Manual functional checks (FT), manual security checks (ST) and additional checks not yet run (XT).
**Related files:** `server-side-scoring.md` and `test_server_scoring.php` (automated checks T01-T35), `deployment-verification.md` (DT01-DT05), `ai-output-review.md` (AI content review).

## 1. Test conditions

| Item | Detail |
|---|---|
| Tester | Researcher (STU136437) |
| Environment | Local Docker Compose stack: web (PHP 8.1, Apache), ai-backend (FastAPI), MySQL 8.0, phpMyAdmin |
| Web address | http://localhost:8080 |
| Data | Synthetic accounts and the three AZ-900 text files in `tests/input-materials/`. No real personal data. |
| Repository version tested | `13cd372` |
| Date executed | 9 December 2026 |
| Status values | Pass, Fail, Not run |

## 2. Functional tests (FT01-FT21)

| ID | Feature | Test case | Expected result | Actual result | Requirement | Status |
|---|---|---|---|---|---|---|
| FT01 | Registration and login | Create an account and log in | Dashboard opens | Dashboard loaded | FR1 | Pass |
| FT02 | Examination selection | Select AZ-900 | Examination is selected | Examination selected | FR2 | Pass |
| FT03 | File-type validation | Upload an unsupported file | Upload rejected | File rejected | FR3, SEC5 | Pass |
| FT04 | File-size validation | Upload a file larger than 5 MB | Upload rejected | File rejected | FR3, SEC5 | Pass |
| FT05 | Summary generation | Generate from uploaded material | Summary shown | Summary displayed | FR4 | Pass |
| FT06 | Flashcard generation | Generate AZ-900 flashcards | Flashcards shown | Flashcards displayed | FR4, FR5 | Pass |
| FT07 | Mock-question generation | Generate AZ-900 questions | Questions and options shown | Questions and options displayed | FR4 | Pass |
| FT08 | Mock-exam completion | Complete and submit an exam | Result stored | Results stored | FR5, FR6 | Pass |
| FT09 | Online generation | Generate without uploading a file | Content shown | Content displayed | FR4 | Pass |
| FT10 | Audit logging | Generate learning content | Event logged | Event logged | FR10, SEC8 | Pass |
| FT11 | Analytics | View recorded study activity | Charts and tables shown | Charts and tables displayed | FR7 | Pass |
| FT12 | User management | Block and unblock a test account | Status and access change | Status and access updated | FR9 | Pass |
| FT13 | Examination management | Add and delete a temporary examination | Catalogue changes | Catalogue updated | FR9 | Pass |
| FT14 | CSV export | Export the audit log | CSV downloads | CSV downloaded correctly | FR10 | Pass |
| FT15 | System Status | Open as an administrator | Diagnostics and timestamp shown | Diagnostics and timestamp displayed | FR8, SEC3 | Pass |
| FT16 | Service unavailability | Stop FastAPI and refresh | Failure detected, page still usable | Failure detected, page remained usable | NFR6 | Pass |
| FT17 | Service recovery | Restart FastAPI and refresh | Online status returns | Online status restored | NFR6 | Pass |
| FT18 | Standard-user restriction | Open System Status as a standard user | Access blocked | Access blocked | SEC3 | Pass |
| FT19 | Unauthenticated restriction | Open System Status while logged out | Access blocked | Access blocked | SEC3 | Pass |
| FT20 | Database unavailability | Stop MySQL and refresh | Safe failure shown, other checks shown | Safe failure shown, other checks displayed | NFR6, SEC9 | Pass |
| FT21 | Diagnostic disclosure | Inspect output during failures | No credentials or raw errors shown | No credentials or raw errors exposed | SEC9 | Pass |

**Summary:** 21 of 21 passed.

| Area | Tests |
|---|---|
| Registration and login | FT01 |
| Examination selection | FT02 |
| Upload validation | FT03, FT04 |
| Content generation | FT05, FT06, FT07, FT09 |
| Mock-exam completion | FT08 |
| Audit logging | FT10 |
| Analytics | FT11 |
| Administration | FT12, FT13 |
| CSV export | FT14 |
| System Status | FT15-FT21 |

## 3. Security checks (ST01-ST09)

These checks were recorded in the earlier evaluation of authentication, access control, file validation and audit logging.

| ID | Security control | Test case | Expected result | Actual result | Requirement | Status |
|---|---|---|---|---|---|---|
| ST01 | Password storage | Create a new account | Password stored as a hash | Password stored as a hash | SEC1 | Pass |
| ST02 | Login validation | Enter an incorrect password | Access denied | Access denied | SEC2 | Pass |
| ST03 | Session handling | Log out after login | Session destroyed | Session destroyed | SEC2 | Pass |
| ST04 | User access control | Open an administrator page as a standard user | Access denied | Access denied | SEC3 | Pass |
| ST05 | Administrator access | Open an administrator page as an administrator | Dashboard shown | Administrator dashboard displayed | SEC3 | Pass |
| ST06 | File-type validation | Upload an unsupported file type | Upload rejected | Upload rejected | SEC5 | Pass |
| ST07 | File-size validation | Upload a file larger than 5 MB | Upload rejected | Upload rejected | SEC5 | Pass |
| ST08 | SQL input handling | Enter malicious input in a form field | Input treated as data | Input treated as data | SEC6 | Pass |
| ST09 | Audit logging | Complete an AI-generation action | Action appears in the audit log | Action recorded in the audit log | SEC8 | Pass |

**Summary:** 9 of 9 passed.
**Scope note:** ST08 covers the tested form path only. Upload checks cover the file extension and size, not file content.

## 4. Additional checks not yet run (XT01-XT07)

Code review suggests these behaviours may differ from the intended design. Each check needs to be run, then its result recorded. The "code review expects" column is a prediction, not a result.

| ID | Check | Procedure | Code review expects | Requirement | Status |
|---|---|---|---|---|---|
| XT01 | HTML in mock-exam text | Store a question containing `<b>test</b>` and open the exam | Text is inserted as HTML, so markup renders (`mock_exam.js` builds the question with `innerHTML`) | SEC6 | Not run |
| XT02 | Upload with no extractable text | Upload an image-only PDF and generate a summary | Generation continues from the examination name alone, with no warning (`main.py` returns empty text) | FR3, FR4 | Not run |
| XT03 | Fallback content label | Stop FastAPI, then generate in upload mode | A fixed template is stored and shown with no label (`AIController.php`, `MockDataHelper.php`) | NFR8 | Not run |
| XT04 | Delete a user or material with a completed exam | As administrator, delete a user who has a completed mock exam | Deletion may fail because result and answer rows reference the material | FR9 | Not run |
| XT05 | Cross-user result access | Open another user's `results.php?id=` as a standard user | Access refused (`results.php` checks ownership or administrator role) | SEC4 | Not run |
| XT06 | Keyboard-only use | Complete a mock exam using the keyboard only | Radio inputs and buttons are reachable | NFR9 | Not run |
| XT07 | Response time | Time page loads and generation for each content type, five runs each | Not predicted | NFR1 | Not run |

## 5. Known limits of this log

- Interactive browser regression workflows were not automated.
- Requirement NFR1 (response time) and NFR9 (accessibility) have no passing evidence until XT07 and XT06 are run.
- Passing checks show that the tested behaviour worked on the tested inputs. They do not show that every input is handled correctly.
