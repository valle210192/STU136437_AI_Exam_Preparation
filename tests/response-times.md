Date: 9 December 2026. Environment: local Docker Compose on the development machine.
Method: curl.exe -w "%{time_total}" against http://localhost:8080/login.php, five runs.
Results (s): 0.017, 0.005, 0.026, 0.005, 0.022. Mean 0.015, maximum 0.026.
Target: 2 s. Scope: server response for the HTML page only.

Browser (Chrome DevTools, Network tab, cache disabled), dashboard.php, five reloads, Load time (ms): 516, 660, 394, 396, 429. Mean 479, maximum 660. Target 2000 ms.

Browser (Chrome DevTools, Network tab, cache disabled), results.php?id=62, five reloads, Load time (ms): 560, 405, 400, 450, 388. Mean 441, maximum 560. Target 2000 ms.

Generation time (online mode, AZ-900, Chrome DevTools Network tab, POST dashboard.php total time), 9 December 2026, one run each: summary 11.55 s; flashcards (10) 4.35 s; mock questions (10) 5.91 s. PHP request timeout: 90 s. The slowest observed time used about 13% of the timeout.

Limitation: single runs, one machine, one network connection; AI response time varies between requests.