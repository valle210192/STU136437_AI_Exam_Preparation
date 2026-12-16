# AI-Enhanced Exam Preparation Platform (AZ-900)

A web platform that generates study summaries, flashcards and mock examinations for the Microsoft Azure Fundamentals (AZ-900) certification. Learners upload their own notes (PDF, DOCX or TXT, up to 5 MB) or generate content from the examination name. Mock exams are scored on the server, and results, analytics and an audit log are stored in MySQL.

This is a final-year computing project (STU136437, Arden University). It is a revision aid, not an authoritative exam source. Generated content can contain errors.

## Architecture

Four Docker Compose services:

| Service | Technology | Port |
|---|---|---|
| `web` | PHP 8.1, Apache, MVC-inspired structure, Chart.js | 8080 |
| `ai-backend` | Python 3.11, FastAPI, OpenAI API (`gpt-4o-mini` by default) | 8000 |
| `db` | MySQL 8.0, schema and 41 examinations seeded by `init.sql` | 3307 |
| `phpmyadmin` | Database inspection during development | 8081 |

PHP handles accounts, uploads, grading and administration. FastAPI builds prompts, calls OpenAI and validates the JSON response.

## Setup

1. Install Docker and Docker Compose.
2. Copy the example environment file and fill in the values:
   ```bash
   cp .env.example .env
   ```
   Required variables: `OPENAI_API_KEY`, `DB_PASS`, `MYSQL_ROOT_PASSWORD`, `ADMIN_PASSWORD`. The `.env` file is excluded from the repository. Never commit it.
3. Start the stack:
   ```bash
   docker compose up --build
   ```
4. Open the services:
   - Web app: [http://localhost:8080](http://localhost:8080)
   - Administrator login: [http://localhost:8080/admin-login.php](http://localhost:8080/admin-login.php)
   - System Status (administrator only): [http://localhost:8080/system-status.php](http://localhost:8080/system-status.php). It checks PHP, MySQL, required tables, FastAPI, the OpenAI key setting and upload storage.
   - phpMyAdmin: [http://localhost:8081](http://localhost:8081)

To reset all data, run `docker compose down -v`. This deletes the database volume.

## Accounts

- **Administrator:** `admin@examprep.com`. The password is the `ADMIN_PASSWORD` value in your `.env`.
- **Learner:** register at `/register.php`, or ask an administrator to create one.

Use synthetic test accounts only. Do not use real email addresses.

## Tests

The `tests/` folder holds the test logs and the server-side scoring suite (T01 to T35):

```bash
docker compose exec -T web php < tests/test_server_scoring.php
```

On PowerShell:

```powershell
Get-Content tests\test_server_scoring.php -Raw | docker compose exec -T web php
```

Logs: `functional-test-log.md`, `server-side-scoring.md`, `deployment-verification.md`, `ai-output-review.md`, `ai-generated-samples.md` and `response-times.md`. Synthetic AZ-900 input files are in `tests/input-materials/`.

## Data and privacy

- The platform stores email addresses, password hashes (bcrypt), roles, uploaded files, generated materials, results and audit events.
- Text from uploaded files (up to 15,000 characters) is sent to the OpenAI API. Do not upload personal or confidential material.
- Use synthetic data only. Test data is deleted when the project is completed.
- Only administrators can delete accounts.

## Known limitations

- Forms have no CSRF tokens.
- The mock-exam answer key is sent to the browser. The stored score is still calculated on the server.
- The stored exam time is 90 seconds per question, not elapsed time.
- Flashcards cannot be flipped by keyboard.
- Uploads are checked by extension and size, not content.
- The AI review found errors in 9 of 180 items (5%), mostly outdated Azure names.
- The services are intended for local use. Do not expose ports 3307 or 8081 on a public network.