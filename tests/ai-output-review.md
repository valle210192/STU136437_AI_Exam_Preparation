# AI Output Review

**Project:** Vali, AI-enhanced AZ-900 exam preparation platform (STU136437)
**Purpose:** Record how generated summaries, flashcards and mock questions were reviewed, and what the review can and cannot show.
**Reference material:** Microsoft (2026a) Study guide for Exam AZ-900, Microsoft Learn.

## 1. How content is generated

| Setting | Value |
|---|---|
| Model | `gpt-4o-mini` by default, set by the `OPENAI_MODEL` environment variable |
| Sampling | temperature 0.9, top_p 0.9 |
| Output limit | 4,000 tokens |
| Prompt variation | A random number is added to each prompt, so identical requests can give different output |
| Upload mode | Up to 15,000 characters of extracted text are sent |
| Online mode | Only the examination name and difficulty are sent. No web content is retrieved. |

## 2. Automatic structural validation

FastAPI rejects a response that is not valid JSON, has the wrong type, or breaks the rules below. PHP then rejects error payloads and empty content before storing anything.

| Content type | Rules |
|---|---|
| Summary | A non-empty list of topics. Each topic has a name and at least five non-empty points. |
| Flashcards | A non-empty list. Each card has a non-empty question and answer. |
| Mock questions | A non-empty list. Each question has text, exactly four non-empty options, an integer `correct_index` from 0 to 3, and an explanation. |

Structural validation checks format only. It cannot detect a factual error.

## 3. Test data

Three synthetic AZ-900 text files are stored in `tests/input-materials/`.

| File | Topic |
|---|---|
| `azure-cloud-concepts.txt` | Cloud concepts |
| `azure-security-governance.txt` | Security and governance |
| `azure-services-architecture.txt` | Services and architecture |

## 4. Review method

The review used four sets of generated content. Three came from the files in tests/input-materials/, and one came from the examination name in online mode.

Generate a summary, 10 flashcards and 10 mock questions from each uploaded file, then the same three items in online mode for AZ-900. This gave 12 generations.

Check each item for structure, relevance to AZ-900 and factual accuracy.

Compare factual claims and terminology with the Microsoft AZ-900 study guide and related Microsoft Learn pages.

For each mock question, check that exactly one option is defensible and that the stored answer matches it.

Record every inaccuracy, however small.

| Item                           | Record                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Date of review                 | 9 December 2026                                                                                                                                              |
| Reviewer                       | Researcher (STU136437)                                                                                                                                       |
| Method note                    | Candidate errors were first identified with AI assistance. The researcher then checked each against the Learn pages below.                                   |
| Items reviewed: summaries      | 4 (20 topics, 100 points)                                                                                                                                    |
| Items reviewed: flashcards     | 40                                                                                                                                                           |
| Items reviewed: mock questions | 40                                                                                                                                                           |
| Learn pages used as reference  | Study guide for Exam AZ-900, skills measured as of July 20, 2026: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900 |
|                                | Azure Blueprints retirement: https://learn.microsoft.com/en-us/azure/governance/blueprints/blueprint-retirement                                              |
|                                | Microsoft Q&A, distance between Azure zones: https://learn.microsoft.com/en-gb/answers/questions/1512114/distance-between-azure-zones                        |



## 5. Results recorded in the earlier evaluation

| Content type | Criterion | Observation | Result |
|---|---|---|---|
| Summary | Clear structure | Content was divided into readable sections | Pass |
| Summary | Relevance to AZ-900 | Content focused on selected Azure topics | Pass |
| Summary | Factual accuracy | Main concepts were correctly explained | Pass |
| Flashcards | Question-and-answer format | Each card presented a question and answer | Pass |
| Flashcards | Relevance to AZ-900 | Cards focused on Azure fundamentals | Pass |
| Flashcards | Suitability for revision | Content was concise and easy to review | Pass |
| Mock questions | Question format | Questions included four options and an explanation | Pass |
| Mock questions | Relevance to AZ-900 | Questions reflected selected Azure topics | Pass |
| Mock questions | Correct-answer quality | Each question had one defensible correct answer | Pass |



## 6. Inaccuracies found

Of 180 items reviewed, 9 contain a confirmed error (5%). The terminology errors came from the model: the input files do not contain the outdated names.

| Content type | Item | Problem | Action |
|---|---|---|---|
| Summary (online) | Security and Compliance, points 1 and 2 | "Azure Active Directory" and "Azure Security Center" are used. The study guide names Microsoft Entra ID and Microsoft Defender for Cloud. | Recorded as outdated terminology |
| Flashcard (online) | 6 | "Azure Active Directory" used. | Recorded as outdated terminology |
| Question (online) | 8 | "Azure Active Directory" used. | Recorded as outdated terminology |
| Summary (services) | Security Features, points 1 and 2 | The same two outdated names. | Recorded as outdated terminology |
| Summary (security) | Security Management, point 5 | "Azure Defender" is an outdated name. | Recorded as outdated terminology, minor |
| Summary (online) | Governance and Management, point 3 | Azure Blueprints is recommended, but it is retiring on 31 January 2027. | Recorded as outdated service |
| Flashcard (cloud concepts) | 10 | Region pairs are described as "geographically close". Azure prefers at least 300 miles where possible. | Recorded as imprecise |

## 7. Limits

- Findings apply only to the items reviewed. They do not show that every generated answer is correct.
- One reviewer assessed the content, with no independent expert check.
- Output varies between requests, so a repeat review could find different items.
- In upload mode, a fixed template replaces generated content if generation fails. The template does not use the uploaded file and is not labelled in the interface. Review only content from a successful generation.
- If an upload yields no extractable text, generation continues from the examination name alone.
