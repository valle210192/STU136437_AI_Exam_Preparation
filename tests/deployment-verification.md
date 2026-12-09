# Deployment Verification

**Project:** Vali, AI-enhanced AZ-900 exam preparation platform (STU136437)
**Requirement tested:** NFR5, deployment repeatability.
**Related files:** `functional-test-log.md`, `server-side-scoring.md`.

## 1. Environment

| Item | Detail |
|---|---|
| Services | `web` (PHP 8.1 and Apache), `ai-backend` (FastAPI), `db` (MySQL 8.0), `phpmyadmin` |
| Configuration | `docker-compose.yml`, `Dockerfile`, `ai-backend/Dockerfile`, `init.sql` |
| Persistent data | Named volume for MySQL data, plus the mounted uploads folder |
| Secrets | `.env` file, excluded from version control by `.gitignore` |
| Host | Docker Desktop on the development machine, then a second environment for DT05 |
| Repository version tested | `13cd372` |
| Date executed | 9 December 2026 |

## 2. Procedure and results

| ID | Check | Procedure | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| DT01 | Stop and restart services | Run `docker compose down`, then `docker compose up -d` | Application is available again | Application became available again | Pass |
| DT02 | Restart with existing storage | Restart the stack with the database volume in place | Records created earlier are still present | Selected records remained available | Pass |
| DT03 | Rebuild without deleting volumes | Run `docker compose up --build -d` without removing volumes | Images rebuild, application starts, records remain | Application started and records remained available | Pass |
| DT04 | Fresh setup from the documented instructions | Follow README and Appendix A in an isolated environment | Stack starts and the home page loads | Setup succeeded in an isolated environment | Pass |
| DT05 | Deploy in a second environment | Repeat the setup on a second machine or environment | Application operates | Application operated successfully | Pass |

**Summary:** 5 of 5 passed.

## 3. Dependency inspection

The administrator System Status page reports these components, with a timestamp and a Refresh Status button.

| Component | What the check does |
|---|---|
| PHP web application | Confirms Apache and PHP are responding |
| MySQL database | Opens a connection and runs a simple query, with a 3-second timeout |
| Required tables | Compares the seven required tables with those present |
| FastAPI AI service | Calls the `/health` endpoint, with a 5-second timeout |
| OpenAI API key | Reports a key-configuration indicator |
| Upload directory | Writes and removes a temporary file |
| Docker services | Summary row. It reports Running only when the other five dependency checks pass. It does not query Docker. |

Related functional checks: FT15 to FT21 in `functional-test-log.md`.

## 4. Limits

- An online status shows that a dependency is reachable. It does not show that content generation works end to end.
- Tests covered two environments. They do not show behaviour on other operating systems or hosts.
- The OpenAI service was reached over the internet during generation. Generation tests therefore depend on external availability.
