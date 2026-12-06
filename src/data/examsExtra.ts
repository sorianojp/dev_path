import type { ExamQuestion } from './exams';

export const EXTRA_EXAM_QUESTIONS: Record<string, ExamQuestion[]> = {
  'html-fundamentals': [
    {
      question: 'Which attribute makes an image lazy-load only as the user scrolls near it?',
      options: ['loading="lazy"', 'defer="true"', 'async="lazy"'],
      answer: 0,
      explanation: 'Native loading="lazy" defers offscreen image downloads until needed.',
    },
    {
      question: 'Why should an interactive clickable control use <button> instead of a <div> with an onclick handler?',
      options: [
        '<button> provides built-in keyboard focus, Enter/Space activation, and screen reader semantics automatically',
        '<div> cannot receive click events in HTML5',
        '<button> automatically styles itself blue',
      ],
      answer: 0,
      explanation: 'Native <button> elements guarantee accessibility and keyboard navigation out of the box.',
    },
    {
      question: 'What does rel="noopener noreferrer" protect against on links with target="_blank"?',
      options: [
        'Prevents the newly opened tab from accessing window.opener and leaking the referrer',
        'Blocks CSS stylesheets on the target page',
        'Forces the link to open in the same tab',
      ],
      answer: 0,
      explanation: 'noopener isolates the new tab from manipulating the originating window.',
    },
    {
      question: 'Which HTML element is best for a self-contained collapsible disclosure widget with zero JavaScript?',
      options: ['<details> with <summary>', '<section> with <header>', '<aside> with <p>'],
      answer: 0,
      explanation: '<details> and <summary> provide accessible native expand/collapse behavior.',
    },
    {
      question: 'Where should the <meta name="viewport" content="width=device-width, initial-scale=1.0"> tag be placed?',
      options: ['Inside <head>', 'At the bottom of <body>', 'Inside <main>'],
      answer: 0,
      explanation: 'Viewport metadata belongs in <head> so mobile browsers render at the correct CSS pixel scale.',
    },
  ],
  'css-layout': [
    {
      question: 'What does box-sizing: border-box change about width: 300px; padding: 20px;?',
      options: [
        'Padding and border are included inside the 300px total width instead of expanding it to 340px',
        'Padding is ignored completely',
        'The element becomes inline',
      ],
      answer: 0,
      explanation: 'border-box makes layout sizing predictable by keeping total rendered width equal to declared width.',
    },
    {
      question: 'Which CSS Grid property creates as many 240px+ columns as fit in the container automatically?',
      options: [
        'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))',
        'grid-columns: auto-240',
        'flex-wrap: grid',
      ],
      answer: 0,
      explanation: 'repeat(auto-fit, minmax(240px, 1fr)) builds responsive grids without media queries.',
    },
    {
      question: 'How does CSS clamp(1rem, 2.5vw, 2rem) behave?',
      options: [
        'Scales fluidly with 2.5vw while never shrinking below 1rem or growing above 2rem',
        'Always picks the average of the three values',
        'Only applies in dark mode',
      ],
      answer: 0,
      explanation: 'clamp(min, preferred, max) creates smooth responsive typography and spacing.',
    },
    {
      question: 'Which CSS media query detects when a user prefers reduced animations?',
      options: ['@media (prefers-reduced-motion: reduce)', '@media (motion: none)', '@media (animation: off)'],
      answer: 0,
      explanation: 'Respecting prefers-reduced-motion improves accessibility for motion-sensitive users.',
    },
    {
      question: 'What is the difference between position: sticky and position: fixed?',
      options: [
        'sticky scrolls normally until hitting its threshold and stays inside its parent container; fixed stays pinned to the viewport',
        'fixed only works on tables',
        'sticky removes the element from document flow immediately',
      ],
      answer: 0,
      explanation: 'position: sticky respects its containing block bounds, while position: fixed pins to the viewport.',
    },
  ],
  'javascript-essentials': [
    {
      question: 'What does the optional chaining operator (?.) do in user?.profile?.email?',
      options: [
        'Safely evaluates to undefined if user or profile is null/undefined instead of throwing TypeError',
        'Creates missing objects automatically',
        'Converts email to a boolean',
      ],
      answer: 0,
      explanation: 'Optional chaining short-circuits safely on nullish values.',
    },
    {
      question: 'How does ?? (nullish coalescing) differ from || (logical OR) when a value is 0?',
      options: [
        '0 ?? 10 returns 0 because 0 is not null/undefined; 0 || 10 returns 10 because 0 is falsy',
        'They both return 10',
        '?? only works on strings',
      ],
      answer: 0,
      explanation: '?? falls back only for null or undefined, preserving valid 0, false, or empty string values.',
    },
    {
      question: 'Why does fetch(url) still resolve its Promise on an HTTP 404 response?',
      options: [
        'fetch only rejects on network failures; check response.ok to handle 4xx/5xx HTTP errors',
        'Because 404 is considered a success status code',
        'Because fetch cannot read HTTP status codes',
      ],
      answer: 0,
      explanation: 'Always check if (!res.ok) throw new Error(...) after awaiting fetch().',
    },
    {
      question: 'What is event delegation in DOM programming?',
      options: [
        'Attaching one listener to a common parent container and checking event.target.closest() for matching child clicks',
        'Adding duplicate listeners to every single list item manually',
        'Preventing events from bubbling',
      ],
      answer: 0,
      explanation: 'Event delegation uses event bubbling to handle dynamic child elements with a single listener.',
    },
    {
      question: 'What does structuredClone(obj) do in modern JavaScript?',
      options: [
        'Performs a deep copy of nested objects, arrays, Dates, Maps, and Sets',
        'Creates a shallow reference to the same object',
        'Serializes functions to JSON',
      ],
      answer: 0,
      explanation: 'structuredClone() is the native deep-cloning API in modern browsers and Node.js.',
    },
  ],
  'sql-essentials': [
    {
      question: 'What is the difference between WHERE and HAVING in a SQL query?',
      options: [
        'WHERE filters individual rows before GROUP BY; HAVING filters aggregated groups after GROUP BY',
        'HAVING runs before FROM',
        'They are completely interchangeable',
      ],
      answer: 0,
      explanation: 'Use WHERE on raw row columns and HAVING on aggregate expressions like COUNT(*) > 5.',
    },
    {
      question: 'What does a LEFT JOIN return when a row in the left table has no match in the right table?',
      options: [
        'Keeps the left row and fills right-table columns with NULL',
        'Drops the left row completely',
        'Throws a foreign key error',
      ],
      answer: 0,
      explanation: 'LEFT JOIN preserves all rows from the left table regardless of whether a right match exists.',
    },
    {
      question: 'What does COALESCE(nickname, full_name, "Guest") return?',
      options: [
        'The first non-NULL value from left to right',
        'All three values concatenated together',
        'NULL if any argument is NULL',
      ],
      answer: 0,
      explanation: 'COALESCE provides clean SQL fallback defaults for NULL columns.',
    },
    {
      question: 'What is the primary purpose of a database B-Tree index on a frequently queried column?',
      options: [
        'Speeds up SELECT/WHERE lookups from full table scans O(n) to O(log n)',
        'Compresses text strings into ZIP archives',
        'Eliminates the need for primary keys',
      ],
      answer: 0,
      explanation: 'Indexes let the query planner jump straight to matching rows at a small write-overhead cost.',
    },
    {
      question: 'Why wrap a multi-step bank transfer (debit + credit) in BEGIN TRANSACTION ... COMMIT?',
      options: [
        'Guarantees atomicity: either both updates succeed together or ROLLBACK undoes everything cleanly',
        'Makes the database skip constraints',
        'Automatically backs up the server to S3',
      ],
      answer: 0,
      explanation: 'Transactions enforce ACID integrity so partial failures never corrupt balances.',
    },
  ],
  'php-essentials': [
    {
      question: 'What does PHP 8\'s match expression do differently from classic switch?',
      options: [
        'Uses strict (===) comparison, never falls through, and returns a value directly',
        'Requires break; on every arm',
        'Uses loose (==) comparison only',
      ],
      answer: 0,
      explanation: 'PHP 8 match expressions are strict, exhaustive, and expression-oriented.',
    },
    {
      question: 'What does the nullsafe operator ($user?->profile?->city) return when $user is null?',
      options: ['null without throwing an error', 'An empty array', 'Throws a fatal TypeError'],
      answer: 0,
      explanation: '?-> short-circuits cleanly to null when any intermediate object is null.',
    },
    {
      question: 'Why should PHP SQL queries always use PDO prepared statements ($stmt->execute([$email]))?',
      options: [
        'Separates SQL syntax from user parameters, preventing SQL injection',
        'Skips connecting to the database',
        'Allows HTML tags inside SQL',
      ],
      answer: 0,
      explanation: 'PDO bound parameters neutralize SQL injection attacks reliably.',
    },
    {
      question: 'Which PHP function safely encodes user text before printing it into HTML to prevent XSS?',
      options: ['htmlspecialchars($text, ENT_QUOTES, "UTF-8")', 'md5($text)', 'json_decode($text)'],
      answer: 0,
      explanation: 'htmlspecialchars escapes <, >, ", and \' so untrusted input cannot execute as HTML/JS.',
    },
    {
      question: 'What does DateTimeImmutable::modify("+7 days") do in PHP?',
      options: [
        'Returns a brand-new DateTimeImmutable 7 days later while leaving the original unchanged',
        'Mutates the original DateTimeImmutable object in place',
        'Deletes the timezone offset',
      ],
      answer: 0,
      explanation: 'DateTimeImmutable prevents accidental shared date mutation bugs.',
    },
  ],
  'python-fundamentals': [
    {
      question: 'Why should you avoid mutable default arguments like `def add(item, items=[]):` in Python?',
      options: [
        'The default list is created once at function definition time and shared across all calls',
        'Python raises a SyntaxError on empty list defaults',
        'It makes the function run slower',
      ],
      answer: 0,
      explanation: 'Use items=None and initialize items = [] inside the function body instead.',
    },
    {
      question: 'What is the main advantage of opening files with `with open("data.txt") as f:`?',
      options: [
        'The context manager closes the file automatically even if an exception occurs',
        'It loads the file into SQLite automatically',
        'It skips UTF-8 decoding',
      ],
      answer: 0,
      explanation: 'with statements guarantee deterministic resource cleanup.',
    },
    {
      question: 'What does the `@dataclass` decorator automatically generate for a Python class?',
      options: [
        '__init__, __repr__, and __eq__ based on typed class fields',
        'A REST API router',
        'Database migrations',
      ],
      answer: 0,
      explanation: 'dataclasses eliminate repetitive constructor and comparison boilerplate.',
    },
    {
      question: 'What is the average time complexity of checking `x in my_set` vs `x in my_list`?',
      options: ['O(1) for set vs O(n) for list', 'O(n) for both', 'O(1) for list vs O(n) for set'],
      answer: 0,
      explanation: 'Sets use hash tables for constant-time membership checks.',
    },
    {
      question: 'What does `sorted(users, key=lambda u: u["score"], reverse=True)` return?',
      options: [
        'A new list sorted by score from highest to lowest without mutating users',
        'Mutates users in place and returns None',
        'Only the single highest user',
      ],
      answer: 0,
      explanation: 'sorted() always returns a fresh sorted list, leaving the input untouched.',
    },
  ],
  'git-essentials': [
    {
      question: 'What is the Golden Rule of `git rebase`?',
      options: [
        'Never rebase commits that have already been pushed to a shared branch like main',
        'Always rebase main onto feature branches',
        'Never commit before rebasing',
      ],
      answer: 0,
      explanation: 'Rebasing rewrites commit hashes, which breaks history for teammates on shared branches.',
    },
    {
      question: 'How do you stop tracking an accidentally committed .env file without deleting it from your local disk?',
      options: ['git rm --cached .env', 'git delete .env', 'git clean -fd'],
      answer: 0,
      explanation: 'git rm --cached removes the file from the Git index while preserving your local file.',
    },
    {
      question: 'Which command copies a single hotfix commit from another branch onto your current branch?',
      options: ['git cherry-pick <hash>', 'git stash pop', 'git tag -a'],
      answer: 0,
      explanation: 'cherry-pick applies just one specific commit without merging the whole branch.',
    },
    {
      question: 'Which Git tool performs a binary search through commit history to pinpoint a regression?',
      options: ['git bisect', 'git blame', 'git status'],
      answer: 0,
      explanation: 'git bisect finds the first bad commit in O(log n) steps.',
    },
    {
      question: 'How can you recover a commit after an accidental `git reset --hard`?',
      options: [
        'Find the previous commit hash with git reflog and create a branch at that hash',
        'Run git pull --force',
        'Committed work is permanently gone immediately',
      ],
      answer: 0,
      explanation: 'git reflog records local HEAD movements for ~30 days, acting as a local safety net.',
    },
  ],
  'oop-fundamentals': [
    {
      question: 'What is the main advantage of a named static factory method like `Duration.fromMinutes(15)`?',
      options: [
        'Makes units and construction intent self-documenting compared to ambiguous constructors',
        'Prevents the class from having fields',
        'Makes every field global',
      ],
      answer: 0,
      explanation: 'Static factories clarify intent and let a class offer multiple named ways to construct instances.',
    },
    {
      question: 'Which design pattern lets you swap algorithms (like shipping calculators) at runtime?',
      options: ['Strategy pattern', 'Singleton pattern', 'Prototype pattern'],
      answer: 0,
      explanation: 'Strategy encapsulates interchangeable algorithms behind a shared interface.',
    },
    {
      question: 'How does the Observer pattern decouple a publisher from subscribers?',
      options: [
        'The publisher emits events to registered callbacks without depending on concrete subscriber classes',
        'The publisher inherits from every subscriber',
        'Subscribers poll the database every millisecond',
      ],
      answer: 0,
      explanation: 'Observer keeps publishers independent of who listens to their events.',
    },
    {
      question: 'How does a Decorator differ from an Adapter?',
      options: [
        'Decorator wraps an object with the same interface to layer behavior; Adapter translates between incompatible interfaces',
        'Adapter deletes methods from a class',
        'Decorator requires multiple inheritance',
      ],
      answer: 0,
      explanation: 'Decorators compose extra behavior (caching, logging); Adapters bridge mismatched APIs.',
    },
    {
      question: 'Why should Value Objects like Money(25, "USD") be immutable?',
      options: [
        'Returning new instances prevents silent shared-mutation bugs across unrelated services',
        'Immutable objects cannot have methods',
        'Value objects cannot be compared for equality',
      ],
      answer: 0,
      explanation: 'Immutability makes Value Objects safe to share and reason about.',
    },
  ],
  'c-fundamentals': [
    {
      question: 'If `int *p` points to address 2000 and `sizeof(int)` is 4, what address is `p + 3`?',
      options: ['2012', '2003', '2004'],
      answer: 0,
      explanation: 'Pointer arithmetic scales by sizeof(*p): 2000 + 3 * 4 = 2012.',
    },
    {
      question: 'Which bitwise expression clears FLAG_EXEC from an unsigned int `perms`?',
      options: ['perms &= ~FLAG_EXEC;', 'perms |= FLAG_EXEC;', 'perms && FLAG_EXEC;'],
      answer: 0,
      explanation: 'Bitwise AND with the inverted mask (~FLAG_EXEC) clears only that bit.',
    },
    {
      question: 'Why was `gets()` removed from C11 in favor of `fgets(buf, sizeof(buf), fp)`?',
      options: [
        'gets() had no buffer size bound and caused stack buffer overflows',
        'gets() could only read numbers',
        'fgets() does not require stdio.h',
      ],
      answer: 0,
      explanation: 'fgets() enforces an explicit maximum byte count and always null-terminates.',
    },
    {
      question: 'Why should you assign `realloc()` to a temporary pointer before overwriting your original pointer?',
      options: [
        'If realloc() fails and returns NULL, assigning directly leaks the original memory block',
        'realloc() only works on stack arrays otherwise',
        'The compiler forbids reusing pointer names',
      ],
      answer: 0,
      explanation: 'Using a temp pointer preserves your original allocation on failure.',
    },
    {
      question: 'Why are `static inline` helper functions generally safer than function-like `#define` macros?',
      options: [
        'They enforce parameter types and evaluate each argument only once',
        'They skip the compiler completely',
        'Macros cannot return values',
      ],
      answer: 0,
      explanation: 'Inline functions eliminate macro double-evaluation bugs like SQUARE(i++).',
    },
  ],
  'cpp-fundamentals': [
    {
      question: 'What does `std::move(vec)` enable when pushing a local vector into a container?',
      options: [
        'Transfers ownership of the internal heap buffer in O(1) without deep copying elements',
        'Deletes the vector immediately',
        'Copies the vector twice for safety',
      ],
      answer: 0,
      explanation: 'std::move casts to an rvalue reference so move constructors steal pointers in O(1).',
    },
    {
      question: 'Why is `std::string_view` ideal for read-only string function parameters?',
      options: [
        'It passes a non-owning (pointer + length) view with zero heap allocation',
        'It compresses text automatically',
        'It mutates the caller string in place',
      ],
      answer: 0,
      explanation: 'string_view avoids allocating a temporary std::string when callers pass literals or slices.',
    },
    {
      question: 'Why must a polymorphic C++ base class define a `virtual` destructor?',
      options: [
        'So deleting a derived object through a base pointer runs the derived destructor cleanly',
        'Because C++ forbids constructors otherwise',
        'To disable std::unique_ptr',
      ],
      answer: 0,
      explanation: 'Without a virtual destructor, deleting via a base pointer causes undefined behavior.',
    },
    {
      question: 'What happens if you read `counts["missing"]` on a non-const `std::unordered_map<std::string, int>`?',
      options: [
        'It inserts "missing" with value 0 into the map',
        'It returns std::nullopt',
        'It throws std::out_of_range',
      ],
      answer: 0,
      explanation: 'Use .contains() or .find() for read-only membership checks without mutating the map.',
    },
    {
      question: 'What is the idiomatic way to catch C++ exceptions?',
      options: [
        'catch (const std::exception& e)',
        'catch (std::exception e)',
        'catch (void* e)',
      ],
      answer: 0,
      explanation: 'Catching by const reference avoids object slicing and unnecessary copies.',
    },
  ],
  'java-fundamentals': [
    {
      question: 'What does Java\'s `try (var res = ...)` (try-with-resources) guarantee?',
      options: [
        'Automatically calls res.close() when the block exits, even if an exception is thrown',
        'Prevents any exception from being thrown',
        'Runs the block on a background thread',
      ],
      answer: 0,
      explanation: 'try-with-resources guarantees AutoCloseable cleanup without manual finally blocks.',
    },
    {
      question: 'What does declaring a `sealed interface Result permits Ok, Err` enable?',
      options: [
        'Restricts implementations to Ok and Err, allowing compiler-verified exhaustive switch expressions',
        'Makes all fields public and mutable',
        'Disables generics',
      ],
      answer: 0,
      explanation: 'Sealed hierarchies let the Java compiler verify that every subtype is handled.',
    },
    {
      question: 'What does `counts.merge(word, 1, Integer::sum)` do on a Java `HashMap<String, Integer>`?',
      options: [
        'Inserts 1 if word is absent, or adds 1 to the existing count if present',
        'Deletes word from the map',
        'Sorts the map alphabetically',
      ],
      answer: 0,
      explanation: 'Map.merge() updates frequency counters cleanly in a single atomic line.',
    },
    {
      question: 'Why should modern Java use `java.time.LocalDate` and `Instant` instead of `java.util.Date`?',
      options: [
        'java.time types are immutable, thread-safe, and have clear timezone semantics',
        'java.util.Date does not store years',
        'java.time runs without a JVM',
      ],
      answer: 0,
      explanation: 'Immutability and explicit UTC/local types eliminate classic Java date bugs.',
    },
    {
      question: 'Why are Java 21 Virtual Threads well suited for high-concurrency I/O services?',
      options: [
        'They are lightweight JVM-managed threads that unmount from OS carrier threads during blocking I/O',
        'They turn off the garbage collector',
        'They only run on single-core CPUs',
      ],
      answer: 0,
      explanation: 'Virtual threads let simple blocking code scale to tens of thousands of concurrent tasks.',
    },
  ],
  'csharp-fundamentals': [
    {
      question: 'What do C# 12 primary constructors (`class Service(IRepo repo)`) simplify?',
      options: [
        'Eliminate repetitive private field declarations and constructor assignments for injected dependencies',
        'Remove the need for interfaces',
        'Make all classes static',
      ],
      answer: 0,
      explanation: 'Primary constructor parameters stay in scope throughout the class body.',
    },
    {
      question: 'How do you constrain a generic type `T` in C# so it must implement `IComparable<T>`?',
      options: ['where T : IComparable<T>', 'T extends IComparable<T>', 'require T is IComparable'],
      answer: 0,
      explanation: 'C# uses the where T : Constraint syntax for generic constraints.',
    },
    {
      question: 'What does `using var reader = new StringReader(text);` guarantee in C#?',
      options: [
        'reader.Dispose() is called automatically when leaving the enclosing scope',
        'reader stays allocated forever',
        'Exceptions inside the scope are swallowed',
      ],
      answer: 0,
      explanation: 'using declarations guarantee IDisposable cleanup even when exceptions occur.',
    },
    {
      question: 'Why is `dict.TryGetValue(key, out var val)` preferred over `ContainsKey` + `dict[key]`?',
      options: [
        'Safely handles missing keys in a single hash lookup without throwing KeyNotFoundException',
        'Sorts the dictionary keys automatically',
        'Deletes the key after reading',
      ],
      answer: 0,
      explanation: 'TryGetValue avoids both exceptions and redundant double hashing.',
    },
    {
      question: 'Which built-in .NET namespace provides high-performance JSON serialization with zero extra packages?',
      options: ['System.Text.Json', 'System.Net.Xml', 'System.Json.Legacy'],
      answer: 0,
      explanation: 'System.Text.Json is .NET\'s built-in, low-allocation JSON serializer.',
    },
  ],
  'typescript-essentials': [
    {
      question: 'What does a custom type predicate return type (`val is User`) tell TypeScript?',
      options: [
        'When the function returns true, TypeScript narrows val to User in that branch',
        'Converts val into a class at runtime',
        'Disables strict null checks',
      ],
      answer: 0,
      explanation: 'Type predicates let reusable boolean helpers drive compile-time type narrowing.',
    },
    {
      question: 'What does the TypeScript `satisfies` operator do?',
      options: [
        'Validates that a value conforms to a type while keeping its narrower inferred literal types',
        'Casts unsafely like `as any`',
        'Freezes the object at runtime',
      ],
      answer: 0,
      explanation: 'satisfies gives compile-time validation without widening specific keys or literals.',
    },
    {
      question: 'What is the return type of an async TypeScript function that returns a number?',
      options: ['Promise<number>', 'number', 'Async<number>'],
      answer: 0,
      explanation: 'Every async function wraps its returned value in a Promise<T>.',
    },
    {
      question: 'How is a mapped type written in TypeScript to transform every property of T?',
      options: ['{ [K in keyof T]: ... }', '{ for K of T: ... }', 'map<T>(K => ...)'],
      answer: 0,
      explanation: 'Mapped types iterate over keyof T using [K in keyof T].',
    },
    {
      question: 'Why is `JSON.parse(raw) as User` risky on untrusted API responses?',
      options: [
        'Type assertions do zero runtime validation, so malformed JSON can still crash at runtime',
        'JSON.parse does not work in TypeScript',
        'It strips all string properties',
      ],
      answer: 0,
      explanation: 'Validate untrusted JSON boundaries at runtime (parse as unknown first) before trusting types.',
    },
  ],
  'react-fundamentals': [
    {
      question: 'When two sibling React components need to share and update the same state, what is the standard pattern?',
      options: [
        'Lift the state up to their closest common parent component',
        'Duplicate the state independently in both siblings',
        'Store it on window.globalState',
      ],
      answer: 0,
      explanation: 'Lifting state up maintains a single source of truth across sibling components.',
    },
    {
      question: 'What kind of state is the best fit for React Context?',
      options: [
        'App-wide, low-frequency state like theme, locale, or current authenticated user',
        'Every keystroke inside a local text input',
        'Temporary loop counters',
      ],
      answer: 0,
      explanation: 'Context avoids deep prop drilling for cross-cutting app state.',
    },
    {
      question: 'What happens in React when you mutate `ref.current = 10` on a `useRef`?',
      options: [
        'The value persists across renders without triggering a re-render',
        'The component immediately re-renders twice',
        'React throws a runtime error',
      ],
      answer: 0,
      explanation: 'Refs hold mutable values or DOM handles without causing re-renders.',
    },
    {
      question: 'Why should a data-fetching `useEffect` abort stale requests with `AbortController` during cleanup?',
      options: [
        'Prevents an older, slower network response from overwriting fresher state after parameters change',
        'Because fetch() cannot return JSON without AbortController',
        'To disable browser caching',
      ],
      answer: 0,
      explanation: 'Aborting in cleanup eliminates out-of-order async race conditions.',
    },
    {
      question: 'When is `useReducer` preferred over several separate `useState` hooks?',
      options: [
        'When multiple state fields transition together through well-defined actions that benefit from a pure reducer function',
        'When a component has zero state',
        'Only when using Redux',
      ],
      answer: 0,
      explanation: 'useReducer centralizes complex state transitions into one pure, testable function.',
    },
  ],
  'nodejs-essentials': [
    {
      question: 'What happens when an Express/Node auth middleware sends a 401 response without calling `next()`?',
      options: [
        'The request pipeline stops immediately and downstream route handlers do not run',
        'The route handler still executes',
        'Node.js exits the process',
      ],
      answer: 0,
      explanation: 'Short-circuiting without next() protects private endpoints cleanly.',
    },
    {
      question: 'Why should Node.js backends hash passwords with `crypto.scryptSync` + per-user random salt instead of SHA-256?',
      options: [
        'scrypt is intentionally slow and memory-hard, resisting GPU brute-force cracking',
        'SHA-256 cannot hash ASCII characters',
        'scrypt allows decrypting passwords back to plaintext',
      ],
      answer: 0,
      explanation: 'Salted KDFs like scrypt and Argon2 protect stored password hashes against offline attacks.',
    },
    {
      question: 'Which HTTP status code should an API return when a client exceeds a rate limit?',
      options: ['429 Too Many Requests', '204 No Content', '401 Unauthorized'],
      answer: 0,
      explanation: '429 signals clients to slow down and retry later.',
    },
    {
      question: 'Which command runs Node.js 20\'s built-in zero-dependency test runner?',
      options: ['node --test', 'node --spec', 'npm --assert'],
      answer: 0,
      explanation: 'node --test runs test files written with node:test and node:assert/strict.',
    },
    {
      question: 'Why should production Node.js servers handle `process.on("SIGTERM", ...)`?',
      options: [
        'To close the HTTP server gracefully so in-flight requests finish before shutdown',
        'To disable SSL certificates',
        'To delete temporary logs',
      ],
      answer: 0,
      explanation: 'Graceful SIGTERM handling enables zero-downtime restarts and deploys.',
    },
  ],
  'linux-cli': [
    {
      question: 'Why should you quote `"*.log"` in `find /var/log -name "*.log"`?',
      options: [
        'Prevents Bash from expanding * in the current directory before passing the pattern to find',
        'find rejects lowercase filenames without quotes',
        'Quoting makes find delete files',
      ],
      answer: 0,
      explanation: 'Quoting ensures find itself evaluates the glob pattern recursively.',
    },
    {
      question: 'In `awk \'{print $2}\'`, what does `$2` represent?',
      options: ['The second whitespace-separated column on each input line', 'The second file on disk', 'The exit code'],
      answer: 0,
      explanation: 'awk automatically splits each line into fields $1, $2, ..., $NF.',
    },
    {
      question: 'Which SSH key file should be added to a remote server\'s `~/.ssh/authorized_keys`?',
      options: ['Only the public key (.pub)', 'The private key', 'Both keys together'],
      answer: 0,
      explanation: 'Keep private keys strictly local; servers only ever need the .pub public key.',
    },
    {
      question: 'What does `curl -sI https://devpath.jpsoriano.dev` return?',
      options: [
        'Only the HTTP status line and response headers silently',
        'The entire HTML page body',
        'Only DNS A records',
      ],
      answer: 0,
      explanation: '-s hides the progress meter and -I performs a HEAD request for headers.',
    },
    {
      question: 'What does `${PORT:-8787}` evaluate to in Bash when `PORT` is unset?',
      options: ['8787', 'An empty string', 'Throws a syntax error'],
      answer: 0,
      explanation: 'Parameter expansion ${VAR:-default} provides a clean fallback when VAR is unset or empty.',
    },
  ],
  'docker-essentials': [
    {
      question: 'How do you let an `api` container talk to a `postgres` container without exposing port 5432 publicly?',
      options: [
        'Attach both to the same user-defined Docker network and omit -p 5432:5432 on postgres',
        'Run postgres with -p 5432:5432',
        'Disable host networking',
      ],
      answer: 0,
      explanation: 'Containers on a shared Docker network reach each other internally without publishing host ports.',
    },
    {
      question: 'Why should secrets like API keys be passed via `--env-file` at runtime instead of `ENV` in a Dockerfile?',
      options: [
        'Dockerfile layers are baked into the image and inspectable by anyone who pulls it',
        'Dockerfiles do not support ENV',
        'Runtime env vars make images larger',
      ],
      answer: 0,
      explanation: 'Keeping secrets out of images keeps builds portable and secure.',
    },
    {
      question: 'What does `Exited (137)` on a Docker container typically mean?',
      options: [
        'The container was killed with SIGKILL, most commonly due to exceeding its memory limit (OOM)',
        'The container exited cleanly with success',
        'The Dockerfile had a syntax error',
      ],
      answer: 0,
      explanation: 'Exit 137 (128 + 9) indicates SIGKILL, usually from the Linux OOM killer.',
    },
    {
      question: 'What does `restart: unless-stopped` do in Docker Compose?',
      options: [
        'Restarts containers automatically after crashes or server reboots unless manually stopped',
        'Restarts healthy containers every minute',
        'Blocks docker stop',
      ],
      answer: 0,
      explanation: 'unless-stopped provides reliable crash and reboot recovery.',
    },
    {
      question: 'Why is setting `--memory 256m` important on containers running on a small VPS?',
      options: [
        'Prevents a memory leak in one container from exhausting host RAM and crashing other services',
        'Docker refuses to start without --memory',
        'Makes builds compile faster',
      ],
      answer: 0,
      explanation: 'Resource limits isolate services and keep the host OS responsive.',
    },
  ],
  'dsa-fundamentals': [
    {
      question: 'Why does a variable-size Sliding Window with an inner while loop still run in O(n) total time?',
      options: [
        'Both left and right pointers only advance forward at most n times each across the entire run',
        'While loops always execute in O(1)',
        'Sets automatically sort the array',
      ],
      answer: 0,
      explanation: 'Total pointer movements are bounded by 2n, giving O(n) linear time.',
    },
    {
      question: 'How much extra space does Floyd\'s Fast & Slow pointer linked-list cycle detection use?',
      options: ['O(1) constant space', 'O(n) Hash Set space', 'O(log n) stack space'],
      answer: 0,
      explanation: 'Only two pointer references (slow and fast) are stored.',
    },
    {
      question: 'What is the guaranteed worst-case time complexity of Merge Sort?',
      options: ['O(n log n)', 'O(n^2)', 'O(n)'],
      answer: 0,
      explanation: 'Merge Sort always divides evenly into log n levels with O(n) merge work per level.',
    },
    {
      question: 'What are the time complexities of `peek()` and `push()` on a Binary Min-Heap?',
      options: ['peek() is O(1) and push() is O(log n)', 'Both are O(n)', 'Both are O(1)'],
      answer: 0,
      explanation: 'The root is always at index 0 (O(1)), and bubbling up takes at most the tree height O(log n).',
    },
    {
      question: 'What is the time complexity of BFS on a graph with V vertices and E edges using an adjacency list?',
      options: ['O(V + E)', 'O(V * E)', 'O(V^2)'],
      answer: 0,
      explanation: 'Each vertex and edge is visited a constant number of times.',
    },
  ],
  'go-fundamentals': [
    {
      question: 'What is the default zero value of an uninitialized int variable in Go?',
      options: ['0', 'nil', 'undefined'],
      answer: 0,
      explanation: 'All Go types have deterministic zero values: 0 for numeric types, false for bool, and "" for string.',
    },
    {
      question: 'How does a Go switch case behave by default after matching?',
      options: [
        'It breaks automatically without needing an explicit break statement',
        'It falls through to the next case unless break is written',
        'It exits the entire program',
      ],
      answer: 0,
      explanation: 'Go prevents accidental fallthrough bugs by breaking automatically at the end of each case.',
    },
    {
      question: 'What does the comma-ok idiom `val, ok := m[key]` check on a Go map?',
      options: [
        'Whether key actually exists in the map versus returning the zero value',
        'Whether the map is sorted alphabetically',
        'Whether the map is thread-safe',
      ],
      answer: 0,
      explanation: 'ok is true if key is present in the map and false if absent.',
    },
    {
      question: 'When must a Go method use a pointer receiver `(s *Struct)`?',
      options: [
        'When the method mutates fields on the receiver or avoids copying a large struct',
        'Whenever the method returns an integer',
        'Only inside package main',
      ],
      answer: 0,
      explanation: 'Value receivers work on a copy, so mutating state requires a pointer receiver.',
    },
    {
      question: 'How does a struct satisfy an interface in Go?',
      options: [
        'Implicitly, simply by implementing all methods declared in the interface',
        'By adding an explicit `implements` keyword',
        'By extending an abstract class',
      ],
      answer: 0,
      explanation: 'Go uses structural typing for interfaces without explicit declarations.',
    },
    {
      question: 'What does `fmt.Errorf("load failed: %w", err)` accomplish?',
      options: [
        'Wraps err so callers can inspect it with errors.Is and errors.As',
        'Converts the error into a warning string only',
        'Clears the error to nil',
      ],
      answer: 0,
      explanation: 'The %w verb preserves the wrapped error chain while adding call-site context.',
    },
    {
      question: 'When does a `defer` statement execute in Go?',
      options: [
        'Right before the surrounding function returns, in LIFO (last-in, first-out) order',
        'Before the function starts',
        'Only if a panic occurs',
      ],
      answer: 0,
      explanation: 'Deferred calls always run when the enclosing function returns, making resource cleanup reliable.',
    },
    {
      question: 'Why is `sync.WaitGroup` commonly used with goroutines launched in `main()`?',
      options: [
        'To wait for all goroutines to call Done() before main exits and terminates the process',
        'To limit strings to ASCII characters',
        'To convert channels into slices',
      ],
      answer: 0,
      explanation: 'When main() returns, the process exits immediately even if other goroutines are still running.',
    },
    {
      question: 'What happens when sending to an unbuffered channel with no active receiver?',
      options: [
        'The sending goroutine blocks until another goroutine receives the value',
        'The value is silently dropped',
        'Go allocates infinite memory',
      ],
      answer: 0,
      explanation: 'Unbuffered channels synchronize sender and receiver directly.',
    },
    {
      question: 'Why should you always `defer cancel()` after calling `context.WithTimeout`?',
      options: [
        'To release internal timer resources immediately when the function exits',
        'To double the timeout window',
        'To retry the HTTP request automatically',
      ],
      answer: 0,
      explanation: 'Deferring cancel() prevents leaking timers if work completes before the deadline.',
    },
    {
      question: 'Why must struct fields start with an uppercase letter for `encoding/json` to serialize them?',
      options: [
        'Only exported (capitalized) identifiers are visible to external packages like encoding/json',
        'Lowercase fields cannot hold strings',
        'JSON only supports uppercase keys',
      ],
      answer: 0,
      explanation: 'In Go, leading capitalization defines package export visibility.',
    },
    {
      question: 'Which command runs Go tests with the built-in concurrency race detector?',
      options: ['go test -race ./...', 'go vet --threads', 'go run --safe'],
      answer: 0,
      explanation: 'go test -race detects unsynchronized concurrent memory accesses during tests.',
    },
    {
      question: 'What does `select` do in Go concurrency?',
      options: [
        'Waits on multiple channel send/receive operations and proceeds with whichever becomes ready first',
        'Queries a SQL database table',
        'Sorts a slice in place',
      ],
      answer: 0,
      explanation: 'select multiplexes channel operations, timeouts, and cancellation cleanly.',
    },
    {
      question: 'Why do production Go services use bounded worker pools for external HTTP calls?',
      options: [
        'To cap open sockets, memory footprint, and downstream rate-limit pressure',
        'Because Go only allows 2 goroutines per CPU',
        'Because channels cannot transmit structs',
      ],
      answer: 0,
      explanation: 'Bounding concurrency protects both local file descriptors and external dependencies.',
    },
    {
      question: 'What is the difference between `len(s)` and `cap(s)` on a Go slice?',
      options: [
        'len is the current number of elements; cap is the backing array capacity before reallocation',
        'len is bytes and cap is megabytes',
        'They are always identical',
      ],
      answer: 0,
      explanation: 'append() grows the slice up to cap before allocating a larger backing array.',
    },
  ],
  'postgresql-design': [
    {
      question: 'What does a FOREIGN KEY constraint enforce?',
      options: [
        'Referential integrity so every child row points to an existing parent row',
        'Automatic full-text indexing on every column',
        'Automatic JSON serialization',
      ],
      answer: 0,
      explanation: 'Foreign keys prevent orphaned records at the database engine level.',
    },
    {
      question: 'Why should monetary amounts be stored as NUMERIC or integer cents instead of FLOAT?',
      options: [
        'Binary floating-point introduces rounding errors on decimal fractions like 0.1 + 0.2',
        'FLOAT cannot store negative numbers',
        'NUMERIC takes 0 bytes on disk',
      ],
      answer: 0,
      explanation: 'Exact decimal or integer-cent types avoid penny rounding drift in financial data.',
    },
    {
      question: 'Why is copying `price_at_purchase` into `order_items` good relational design?',
      options: [
        'Past orders retain the exact price paid even when catalog prices change later',
        'SQL cannot join numeric columns',
        'It eliminates the need for primary keys',
      ],
      answer: 0,
      explanation: 'Capturing historical snapshots preserves invoice accuracy over time.',
    },
    {
      question: 'What is the main trade-off of adding many indexes to a write-heavy table?',
      options: [
        'Every INSERT, UPDATE, and DELETE must maintain each index, slowing writes and using extra disk',
        'SELECT queries stop returning sorted rows',
        'Transactions are disabled',
      ],
      answer: 0,
      explanation: 'Indexes accelerate reads at the cost of write amplification and storage.',
    },
    {
      question: 'For a composite B-Tree index on `(tenant_id, created_at)`, which query uses it best?',
      options: [
        "WHERE tenant_id = 7 AND created_at >= '2026-01-01'",
        "WHERE created_at >= '2026-01-01' without tenant_id",
        'WHERE tenant_id + 1 = 8',
      ],
      answer: 0,
      explanation: 'Composite B-Tree indexes follow the leftmost-prefix rule: equality on the leading column unlocks range scans on the next.',
    },
    {
      question: 'When is a partial index like `CREATE INDEX ... WHERE status = \'pending\'` most useful?',
      options: [
        'When queries frequently target a small hot subset of rows in a large table',
        'When every row has status = pending',
        'When the table has no primary key',
      ],
      answer: 0,
      explanation: 'Partial indexes stay tiny in RAM and incur zero maintenance overhead on completed rows.',
    },
    {
      question: 'Why does `WHERE LOWER(email) = \'a@b.com\'` normally bypass a plain index on `(email)`?',
      options: [
        'Wrapping the column in a function prevents direct B-Tree lookup unless an expression index on LOWER(email) exists',
        'B-Tree indexes cannot index text columns',
        'LOWER() disables WHERE clauses',
      ],
      answer: 0,
      explanation: 'Expression indexes (or citext) allow indexed case-insensitive searches.',
    },
    {
      question: 'What does Atomicity in ACID guarantee?',
      options: [
        'All statements in a transaction succeed together or roll back together on failure',
        'Queries always finish in under 1ms',
        'Tables never need backups',
      ],
      answer: 0,
      explanation: 'Atomicity prevents half-applied updates if an error or crash occurs mid-transaction.',
    },
    {
      question: 'How does PostgreSQL MVCC prevent readers from blocking writers?',
      options: [
        'Each transaction reads a consistent snapshot of row versions while writers append new versions',
        'PostgreSQL runs only one query at a time',
        'PostgreSQL disables transactions during SELECTs',
      ],
      answer: 0,
      explanation: 'Multi-Version Concurrency Control enables high concurrent read/write throughput.',
    },
    {
      question: 'What does `SELECT ... FOR UPDATE` do inside a transaction?',
      options: [
        'Locks the matched rows so concurrent transactions wait before modifying them',
        'Deletes the matched rows immediately',
        'Converts the table to read-only permanently',
      ],
      answer: 0,
      explanation: 'Row-level locking prevents race conditions like double-spending a wallet balance.',
    },
    {
      question: 'How does a window function (`OVER (...)`) differ from `GROUP BY`?',
      options: [
        'Window functions keep every individual row while adding group or running calculations',
        'Window functions delete duplicate rows',
        'Window functions cannot use ORDER BY',
      ],
      answer: 0,
      explanation: 'GROUP BY collapses rows into one per group; window functions preserve row-level detail.',
    },
    {
      question: 'Which PostgreSQL index type accelerates JSONB containment (`@>`) and full-text search?',
      options: ['GIN (Generalized Inverted Index)', 'Unindexed sequential scan', 'Hash index only'],
      answer: 0,
      explanation: 'GIN indexes map internal keys/tokens inside composite values like JSONB and tsvectors.',
    },
    {
      question: 'Why should you use `CREATE INDEX CONCURRENTLY` on large live tables?',
      options: [
        'It builds the index without blocking concurrent INSERT, UPDATE, and DELETE writes',
        'It skips half the rows to finish faster',
        'It automatically compresses old backups',
      ],
      answer: 0,
      explanation: 'Standard CREATE INDEX takes a write-blocking lock until the build completes.',
    },
    {
      question: 'What is the main benefit of a CTE (`WITH step AS (...)`) in complex analytics queries?',
      options: [
        'Organizes multi-stage logic into readable named steps top-to-bottom',
        'Removes the need for FROM clauses',
        'Automatically shards the database',
      ],
      answer: 0,
      explanation: 'CTEs make layered queries far easier to read, test, and refactor than nested subqueries.',
    },
    {
      question: 'What does `EXPLAIN (ANALYZE, BUFFERS)` show that plain `EXPLAIN` does not?',
      options: [
        'Actual execution times, actual row counts, and shared buffer cache hits/reads',
        'Only table creation DDL',
        'User passwords',
      ],
      answer: 0,
      explanation: 'EXPLAIN ANALYZE actually runs the query to compare planner estimates against real runtime metrics.',
    },
  ],
  'system-design-fundamentals': [
    {
      question: 'Why do backend engineers track p95 and p99 latency instead of only average latency?',
      options: [
        'Averages hide slow tail outliers that hurt real users experiencing cache misses or lock waits',
        'p99 is always smaller than the median',
        'Averages cannot measure milliseconds',
      ],
      answer: 0,
      explanation: 'Tail latency reveals worst-case user experience masked by arithmetic means.',
    },
    {
      question: 'Why should web application servers stay stateless behind a load balancer?',
      options: [
        'Any server can handle any request, enabling effortless horizontal autoscaling and failover',
        'Stateless servers do not need databases',
        'Load balancers cannot route HTTPS otherwise',
      ],
      answer: 0,
      explanation: 'Storing session state externally in Redis or SQL lets instances scale up or down freely.',
    },
    {
      question: 'What happens on a cache miss in the cache-aside (lazy-loading) pattern?',
      options: [
        'The application queries the database, writes the result into the cache with a TTL, and returns it',
        'The request immediately returns HTTP 500',
        'The database restarts automatically',
      ],
      answer: 0,
      explanation: 'Cache-aside populates the cache on demand and keeps read-heavy paths fast.',
    },
    {
      question: 'What is a cache stampede (thundering herd)?',
      options: [
        'Many concurrent requests miss an expired hot key simultaneously and overwhelm the database',
        'A CDN serving static images too quickly',
        'A database backup finishing early',
      ],
      answer: 0,
      explanation: 'Request coalescing, jittered TTLs, or probabilistic early refresh prevent stampedes.',
    },
    {
      question: 'A user updates their profile and refreshes immediately, seeing old data. What is the most likely cause?',
      options: [
        'Replication lag on a read replica that has not yet applied the leader write',
        'DNS expired in 1 second',
        'The browser disabled CSS',
      ],
      answer: 0,
      explanation: 'Reading a user\'s own recent writes from the leader guarantees read-your-own-writes consistency.',
    },
    {
      question: 'What happens if you shard a global table by `country` when 80% of traffic comes from one country?',
      options: [
        'A hot shard forms and bottlenecks 80% of traffic while other shards sit mostly idle',
        'Traffic splits evenly across all shards automatically',
        'Cross-shard joins become O(1)',
      ],
      answer: 0,
      explanation: 'Shard keys need high cardinality and uniform distribution to avoid hot spots.',
    },
    {
      question: 'What problem does consistent hashing solve in distributed caches and sharded stores?',
      options: [
        'Minimizes the fraction of keys that must move when nodes are added or removed',
        'Eliminates the need for network sockets',
        'Compresses JSON payloads by 90%',
      ],
      answer: 0,
      explanation: 'Consistent hashing remaps only ~1/N keys on topology changes instead of rehashing nearly everything.',
    },
    {
      question: 'Why must message queue consumers be idempotent under at-least-once delivery?',
      options: [
        'Retries after timeouts or crashes can deliver the same message twice, so reprocessing must not duplicate side effects',
        'Queues never retry failed jobs',
        'Idempotency shrinks message headers',
      ],
      answer: 0,
      explanation: 'Idempotency keys or unique DB constraints guarantee safe retries.',
    },
    {
      question: 'What is the purpose of a Dead-Letter Queue (DLQ)?',
      options: [
        'Isolates repeatedly failing poison messages so they do not block healthy queue processing',
        'Deletes all messages after 1 second',
        'Replaces the primary relational database',
      ],
      answer: 0,
      explanation: 'DLQs let engineers inspect, fix, and replay failed messages without stalling the main queue.',
    },
    {
      question: 'Why should retry logic combine exponential backoff with random jitter?',
      options: [
        'To prevent synchronized waves of retrying clients from hammering a recovering service together',
        'To increase server CPU usage',
        'To bypass TLS certificates',
      ],
      answer: 0,
      explanation: 'Jitter spreads retry attempts evenly over time so downstream services can recover.',
    },
    {
      question: 'What does a Circuit Breaker pattern do when a downstream dependency keeps failing?',
      options: [
        'Fails fast immediately for a cooldown window instead of piling up slow hanging threads',
        'Shuts down the entire cloud region',
        'Disables authentication',
      ],
      answer: 0,
      explanation: 'Failing fast prevents thread-pool exhaustion and cascading outages across upstream services.',
    },
    {
      question: 'In service observability, what does the RED method measure?',
      options: ['Rate, Errors, and Duration', 'RAM, Ethernet, and Disk', 'Read, Execute, and Delete'],
      answer: 0,
      explanation: 'RED focuses directly on user-facing request throughput, failure rate, and latency.',
    },
    {
      question: 'Why do analytics-enabled URL shorteners usually return HTTP 302 instead of 301?',
      options: [
        '301 is cached aggressively by browsers, bypassing the shortener server so repeat clicks are not counted',
        '302 is encrypted while 301 is plaintext',
        'Browsers block 301 redirects',
      ],
      answer: 0,
      explanation: 'HTTP 302 ensures browsers check the redirect endpoint so click analytics stay accurate.',
    },
    {
      question: 'Why do large social networks use a hybrid push/pull model for news feeds?',
      options: [
        'Pushing celebrity posts to millions of follower timelines causes extreme write amplification, so celebrity posts are merged on read',
        'Push fan-out cannot store timestamps',
        'Pull fan-out requires zero database reads',
      ],
      answer: 0,
      explanation: 'Hybrid fan-out keeps normal feeds instant while protecting writes from high-follower accounts.',
    },
    {
      question: 'Why is keyset (cursor) pagination preferred over large `OFFSET` pagination at scale?',
      options: [
        'Large OFFSET scans and discards thousands of skipped rows, whereas cursor pagination jumps directly via an index',
        'OFFSET is invalid in PostgreSQL',
        'Cursor pagination requires no indexes',
      ],
      answer: 0,
      explanation: 'Cursor pagination keeps deep-page queries O(log N) and avoids skipped/duplicate items when rows are inserted.',
    },
  ],
  'nextjs-fullstack': [
    {
      question: 'What happens to a shared parent `layout.tsx` when navigating between sibling pages in Next.js App Router?',
      options: [
        'It stays mounted and preserves its UI state while only the child page swaps',
        'It triggers a full browser reload every time',
        'It is removed in production builds',
      ],
      answer: 0,
      explanation: 'Partial rendering keeps shared layouts mounted across sibling route transitions.',
    },
    {
      question: 'In the Next.js App Router (`app/`), what kind of component is a file by default if no directive is added?',
      options: ['React Server Component', 'Client Component', 'Web Worker'],
      answer: 0,
      explanation: 'All components inside app/ are Server Components by default unless marked with "use client".',
    },
    {
      question: 'Why should `"use client"` boundaries be pushed down to small interactive leaf components?',
      options: [
        'To minimize client-side JavaScript bundle size while keeping data fetching and heavy rendering on the server',
        'Because Server Components cannot output HTML',
        'Because Tailwind CSS only works in Server Components',
      ],
      answer: 0,
      explanation: 'Smaller client boundaries keep JS downloads low and improve Core Web Vitals.',
    },
    {
      question: 'What does exporting `generateStaticParams()` from `app/courses/[slug]/page.tsx` enable?',
      options: [
        'Pre-rendering known dynamic routes as static HTML at build time',
        'Disabling TypeScript checks on route parameters',
        'Encrypting query strings in the browser',
      ],
      answer: 0,
      explanation: 'generateStaticParams lists dynamic segments to pre-generate during next build.',
    },
    {
      question: 'How do you prevent sequential data-fetching waterfalls for two independent queries inside an async Server Component?',
      options: [
        'Run them concurrently with Promise.all([queryA, queryB])',
        'Delay the second query with setTimeout',
        'Move both queries into useEffect on the client',
      ],
      answer: 0,
      explanation: 'Promise.all executes independent async requests in parallel.',
    },
    {
      question: 'Why must `error.tsx` in the App Router declare `"use client"` at the top?',
      options: [
        'Error boundaries run on the client so users can catch render failures and click reset() to recover',
        'Server Components cannot throw errors',
        'error.tsx only handles CSS syntax issues',
      ],
      answer: 0,
      explanation: 'React Error Boundaries are client components that provide interactive recovery.',
    },
    {
      question: 'What is the purpose of `<Suspense fallback={<Skeleton />}>` around a slow async Server Component?',
      options: [
        'Streams the surrounding page shell immediately while the slow widget resolves in the background',
        'Blocks the entire HTTP response until every query completes',
        'Caches the component forever in localStorage',
      ],
      answer: 0,
      explanation: 'Streaming with Suspense improves Time to First Byte (TTFB) and perceived speed.',
    },
    {
      question: 'Can a single route segment folder contain both `page.tsx` and `route.ts` at the exact same URL?',
      options: [
        'No; they conflict on the same path, so API handlers should live under a separate segment like /api/...',
        'Yes; Next.js automatically merges both responses',
        'Only when running in development mode',
      ],
      answer: 0,
      explanation: 'A segment can serve either a UI page or a Route Handler, not both at the exact same URL.',
    },
    {
      question: 'Why must every `"use server"` Server Action re-check authentication and validate inputs on the server?',
      options: [
        'Server Actions are exposed as HTTP POST endpoints that attackers can call directly with forged payloads',
        'HTML forms ignore required attributes in production',
        'Server Actions cannot return JSON errors',
      ],
      answer: 0,
      explanation: 'Client validation is purely UX; security and authorization must always be enforced on the server.',
    },
    {
      question: 'What does calling `revalidatePath("/tasks")` at the end of a Server Action do?',
      options: [
        'Purges cached data for /tasks so the updated list renders immediately',
        'Deletes the /tasks folder from disk',
        'Logs the user out of their session',
      ],
      answer: 0,
      explanation: 'revalidatePath refreshes cached route data after mutations cleanly.',
    },
    {
      question: 'Why are `HttpOnly` cookies preferred over `localStorage` for authentication session tokens?',
      options: [
        'JavaScript cannot access HttpOnly cookies, protecting session tokens from XSS theft',
        'localStorage does not persist across page reloads',
        'HttpOnly cookies bypass HTTPS',
      ],
      answer: 0,
      explanation: 'HttpOnly + Secure + SameSite=Lax cookies defend against client-side token exfiltration.',
    },
    {
      question: 'Why do Next.js apps cache their database client pool on `globalThis` during development?',
      options: [
        'To stop Hot Module Replacement (HMR) from spawning new connection pools on every file save',
        'Because databases run inside the browser window',
        'To disable SQL parameterization',
      ],
      answer: 0,
      explanation: 'A global singleton prevents exhausting database connection limits during local HMR.',
    },
    {
      question: 'What Core Web Vital does `next/font` help optimize by matching fallback font metrics?',
      options: ['Cumulative Layout Shift (CLS)', 'Server Disk IOPS', 'TLS Handshake Latency'],
      answer: 0,
      explanation: 'Self-hosting fonts with adjusted fallback metrics prevents visible text jumping on load.',
    },
    {
      question: 'What happens if you prefix a private database password or API secret with `NEXT_PUBLIC_`?',
      options: [
        'Next.js embeds the secret into client-side JavaScript bundles where anyone can inspect it',
        'Next.js keeps it strictly on the server',
        'Next.js hashes it automatically',
      ],
      answer: 0,
      explanation: 'Never expose server secrets with NEXT_PUBLIC_; keep them in server-only environment variables.',
    },
    {
      question: 'What does `output: "standalone"` in `next.config.ts` generate for Docker / VPS hosting?',
      options: [
        'A minimal self-contained Node server bundle containing only the traced runtime files needed for production',
        'A static PDF export of the site',
        'An automatic Kubernetes cluster',
      ],
      answer: 0,
      explanation: 'Standalone builds drastically reduce container size and startup overhead on self-hosted servers.',
    },
  ],
  'ai-engineering': [
    {
      question: 'Why should extraction and classification LLM calls use a low temperature (0.0 to 0.2)?',
      options: [
        'Produces more deterministic, repeatable outputs with less random drift',
        'Doubles the maximum context window',
        'Removes the need for API authentication',
      ],
      answer: 0,
      explanation: 'Low temperature focuses sampling on the highest-probability tokens.',
    },
    {
      question: 'What is the best way to reduce LLM hallucinations when extracting fields that may be absent from input text?',
      options: [
        'Explicitly allow null/unknown values in the schema and instruct the model not to guess',
        'Raise temperature to 2.0',
        'Ask the model to output longer paragraphs',
      ],
      answer: 0,
      explanation: 'Providing an explicit null/unknown escape hatch prevents forced fabrication.',
    },
    {
      question: 'Why should you still validate structured LLM JSON responses with Zod or Pydantic on your backend?',
      options: [
        'Runtime validation enforces exact types and constraints before writing to databases or calling downstream APIs',
        'TypeScript types execute automatically at runtime',
        'JSON.parse enforces enum schemas automatically',
      ],
      answer: 0,
      explanation: 'Runtime validators catch malformed or out-of-range outputs safely.',
    },
    {
      question: 'During LLM function/tool calling, who actually executes the database query or external API request?',
      options: [
        'Your application server executes the tool and passes the structured result back to the model',
        'The LLM connects directly to your private database',
        'The browser executes server SQL locally',
      ],
      answer: 0,
      explanation: 'The model only requests a tool call; your server retains full control over execution and permissions.',
    },
    {
      question: 'Why do production RAG systems frequently combine vector similarity search with keyword (BM25) search?',
      options: [
        'Vector search captures semantic meaning while keyword search catches exact error codes, IDs, and proper nouns',
        'Vector search cannot embed English text',
        'BM25 requires dedicated GPUs',
      ],
      answer: 0,
      explanation: 'Hybrid search combines semantic recall with exact lexical precision.',
    },
    {
      question: 'When a RAG assistant answers incorrectly, what should you inspect first?',
      options: [
        'Whether the retriever actually placed the relevant source chunks in the top-K context',
        'The CSS font family of the chat window',
        'The favicon format',
      ],
      answer: 0,
      explanation: 'Most RAG errors originate in retrieval rather than generation.',
    },
    {
      question: 'What metric does streaming LLM output via Server-Sent Events (SSE) dramatically improve?',
      options: ['Time to First Token (TTFT) and perceived speed', 'Database storage size', 'DNS lookup time'],
      answer: 0,
      explanation: 'Users begin reading in milliseconds rather than waiting for the full completion.',
    },
    {
      question: 'Why must multi-turn chat apps bound or compact conversation history?',
      options: [
        'Unbounded history increases token cost and latency every turn until exceeding the context window',
        'Longer histories make API calls free',
        'Browsers delete JSON arrays over 5 items',
      ],
      answer: 0,
      explanation: 'Windowing or summarizing older turns keeps cost and latency predictable.',
    },
    {
      question: 'Why is a system-prompt rule like "Never show other users\' records" insufficient for multi-tenant security?',
      options: [
        'Prompt injection can override prompt instructions; authorization must be enforced in server code and SQL',
        'System prompts expire after 60 seconds',
        'LLMs cannot read English rules',
      ],
      answer: 0,
      explanation: 'Deterministic backend access checks are mandatory for tenant isolation.',
    },
    {
      question: 'Why should you cap the maximum number of tool-call iterations in an agent loop?',
      options: [
        'Prevents infinite loops and runaway API token spend when a tool keeps failing',
        'Increases model temperature automatically',
        'Disables JSON parsing',
      ],
      answer: 0,
      explanation: 'Bounded loops protect latency budgets and API billing.',
    },
    {
      question: 'Why are golden eval datasets important before modifying prompts or switching models?',
      options: [
        'They catch silent regressions across real edge cases instead of relying on manual spot-checks',
        'Models refuse to run without an eval CSV',
        'Evals eliminate the need for unit tests',
      ],
      answer: 0,
      explanation: 'Automated evals provide objective pass/fail signal before deployment.',
    },
    {
      question: 'Why should static system prompts and shared reference docs be placed BEFORE dynamic user input?',
      options: [
        'Prefix prompt caching reuses cached computation on unchanged leading tokens, cutting cost and latency',
        'Models read tokens strictly from right to left',
        'Dynamic input cannot appear at the end of a request',
      ],
      answer: 0,
      explanation: 'Stable prefixes maximize provider prompt-cache hit rates.',
    },
    {
      question: 'What is model routing (model tiering) in production AI systems?',
      options: [
        'Sending simple tasks to fast, inexpensive models and reserving larger reasoning models for complex queries',
        'Calling every available model for every request',
        'Routing HTTP traffic without TLS',
      ],
      answer: 0,
      explanation: 'Tiering optimizes both unit economics and latency without sacrificing quality.',
    },
    {
      question: 'What should happen before an AI agent executes a destructive action like deleting records or charging a card?',
      options: [
        'Require explicit human-in-the-loop confirmation and server-side permission checks',
        'Execute silently with temperature 1.5',
        'Skip authentication to save latency',
      ],
      answer: 0,
      explanation: 'Human confirmation gates prevent irreversible damage from misinterpretation or prompt injection.',
    },
    {
      question: 'What is the highest-leverage way to use thumbs-down user feedback from a live AI assistant?',
      options: [
        'Convert real failure cases into permanent test cases in your automated eval suite',
        'Delete all logs nightly',
        'Disable streaming permanently',
      ],
      answer: 0,
      explanation: 'Turning production failures into evals creates a compounding quality flywheel.',
    },
  ],
  'flutter-dart': [
    {
      question: 'What does `nickname ?? "Guest"` evaluate to in Dart when `nickname` is `null`?',
      options: ['"Guest"', 'null', 'A compile-time syntax error'],
      answer: 0,
      explanation: 'The ?? null-coalescing operator returns the right-hand fallback when the left expression is null.',
    },
    {
      question: 'Why should Flutter widgets use `const` constructors whenever their inputs are compile-time constants?',
      options: [
        'Flutter reuses canonicalized constant instances and skips unnecessary rebuild work',
        'const disables Dart null safety',
        'const allows mutating widget fields later',
      ],
      answer: 0,
      explanation: 'Const widgets reduce garbage collection and keep frame rendering smooth.',
    },
    {
      question: 'What happens if you increment a counter variable in a `StatefulWidget` without calling `setState()`?',
      options: [
        'The value changes in memory, but Flutter does not rebuild the widget so the UI stays outdated',
        'The app crashes immediately',
        'Flutter restarts from main()',
      ],
      answer: 0,
      explanation: 'setState() schedules a rebuild so the updated state is reflected on screen.',
    },
    {
      question: 'How do you fix a `RenderFlex overflowed` error caused by a long `Text` widget inside a `Row`?',
      options: [
        'Wrap the Text widget in Expanded or Flexible so it receives bounded width constraints',
        'Remove MaterialApp from main.dart',
        'Replace Text with a double',
      ],
      answer: 0,
      explanation: 'Expanded constrains the child to the remaining width so text wraps or ellipsizes cleanly.',
    },
    {
      question: 'Why is `ListView.builder` preferred over `SingleChildScrollView` + `Column` for long lists?',
      options: [
        'ListView.builder lazily builds only visible on-screen items, keeping memory and scroll performance smooth',
        'Column cannot hold more than 3 widgets',
        'ListView.builder disables touch events',
      ],
      answer: 0,
      explanation: 'Lazy virtualization prevents building hundreds of offscreen widgets up front.',
    },
    {
      question: 'Why should widgets use `Theme.of(context).colorScheme` instead of hardcoding `Colors.white`?',
      options: [
        'So the UI adapts automatically to light mode, dark mode, and brand theme changes',
        'Colors.white is invalid in Flutter 3',
        'Hardcoded colors break Android builds',
      ],
      answer: 0,
      explanation: 'Semantic theme tokens preserve contrast across light and dark modes.',
    },
    {
      question: 'Where should you dispose a `TextEditingController` created inside a `StatefulWidget`?',
      options: ['Inside the State class dispose() method', 'Inside build()', 'Inside main()'],
      answer: 0,
      explanation: 'Calling dispose() frees listeners and prevents memory leaks when the widget is unmounted.',
    },
    {
      question: 'In `go_router`, how does `context.push("/item/1")` differ from `context.go("/item/1")`?',
      options: [
        'push() adds the route on top of the current stack for back navigation; go() replaces the stack to match the path',
        'go() closes the mobile app',
        'They behave identically in all cases',
      ],
      answer: 0,
      explanation: 'Using push vs go appropriately gives users expected Back button behavior.',
    },
    {
      question: 'Why should you avoid kicking off an HTTP request directly inside a widget `build()` method?',
      options: [
        'build() can run many times per second on state or layout changes, causing duplicate network calls',
        'Dart forbids async functions in Flutter',
        'HTTP requests only work inside StatelessWidget',
      ],
      answer: 0,
      explanation: 'Trigger data loads in initState(), event handlers, or a dedicated state controller instead.',
    },
    {
      question: 'Where should sensitive authentication tokens be persisted on a Flutter mobile app?',
      options: [
        'In encrypted OS storage using flutter_secure_storage (Keychain / Keystore)',
        'In an unencrypted public text file',
        'Hardcoded inside pubspec.yaml',
      ],
      answer: 0,
      explanation: 'flutter_secure_storage protects credentials using OS-level encryption.',
    },
    {
      question: 'What is the purpose of `await tester.pump()` in a Flutter widget test after simulating a button tap?',
      options: [
        'Triggers a frame rebuild so widget state changes render before assertions run',
        'Deploys the APK to the Play Store',
        'Clears all test expectations',
      ],
      answer: 0,
      explanation: 'Widget tests control frame rendering explicitly for fast, deterministic assertions.',
    },
    {
      question: 'Which command checks a Flutter project for static type errors and lint warnings?',
      options: ['flutter analyze', 'flutter paint', 'flutter format --run'],
      answer: 0,
      explanation: 'flutter analyze runs the Dart static analyzer across the entire project.',
    },
    {
      question: 'Which command builds a release Android App Bundle (AAB) for Google Play?',
      options: ['flutter build appbundle --release', 'flutter run --debug', 'dart compile exe'],
      answer: 0,
      explanation: 'Google Play requires signed AAB bundles produced by flutter build appbundle.',
    },
    {
      question: 'What is Flutter\'s core layout rule?',
      options: [
        'Constraints go down, sizes go up, and the parent sets the position',
        'Sizes go down and constraints are ignored',
        'Every widget must have a fixed pixel width',
      ],
      answer: 0,
      explanation: 'Understanding Flutter\'s single-pass constraint protocol makes layout debugging straightforward.',
    },
    {
      question: 'Why should business logic and API calls be separated from UI widgets into controllers/notifiers?',
      options: [
        'Keeps widgets focused on presentation, enables sharing state across screens, and makes logic unit-testable',
        'Flutter crashes if a file exceeds 50 lines',
        'Controllers run on a remote server automatically',
      ],
      answer: 0,
      explanation: 'Layered UI, Logic, and Data separation scales cleanly as apps grow.',
    },
  ],
  'rust-fundamentals': [
    {
      question: 'What happens in Rust if you try to reassign a variable declared with `let x = 5;` without `mut`?',
      options: [
        'The compiler rejects it with a compile-time error because bindings are immutable by default',
        'It silently ignores the reassignment at runtime',
        'It causes a segmentation fault',
      ],
      answer: 0,
      explanation: 'Immutability by default prevents accidental state mutation.',
    },
    {
      question: 'Why does Rust move ownership of a `String` on `let s2 = s1;` instead of shallow-copying both pointers?',
      options: [
        'To guarantee exactly one owner frees the heap buffer once, preventing double-free memory corruption',
        'Because Rust cannot copy integers either',
        'Because String is stored in the CPU cache only',
      ],
      answer: 0,
      explanation: 'Single ownership provides deterministic memory cleanup without a garbage collector.',
    },
    {
      question: 'Which reference combination does Rust\'s borrow checker reject in the same active scope?',
      options: [
        'Holding a mutable reference (&mut T) at the same time as any other reference (&T or &mut T) to the same data',
        'Holding multiple shared immutable references (&T)',
        'Borrowing a String as &str',
      ],
      answer: 0,
      explanation: 'Aliasing XOR Mutability prevents data races and dangling pointers at compile time.',
    },
    {
      question: 'Why should Rust functions generally take `s: &str` instead of `s: &String`?',
      options: [
        '&str accepts both String references (via deref coercion) and string literals without forcing heap allocation',
        '&String is invalid Rust syntax',
        '&str automatically mutates the caller string',
      ],
      answer: 0,
      explanation: 'Accepting string slices makes APIs more flexible and idiomatic.',
    },
    {
      question: 'What does `#[derive(Debug)]` on a struct enable?',
      options: [
        'Formatting the struct with {:?} for debugging, logging, and test failure output',
        'Automatic SQL table creation',
        'Disabling the borrow checker',
      ],
      answer: 0,
      explanation: 'Derive macros generate standard trait implementations automatically.',
    },
    {
      question: 'What happens if you add a new variant to a Rust `enum` and forget to update an existing `match`?',
      options: [
        'Compilation fails because Rust match expressions must be exhaustive',
        'Rust returns null at runtime',
        'The new variant is silently ignored',
      ],
      answer: 0,
      explanation: 'Exhaustive matching catches unhandled states at compile time.',
    },
    {
      question: 'What does the `?` operator do on a `Result<T, E>` inside a function returning `Result`?',
      options: [
        'Extracts the Ok value or returns early with Err(e) if the operation failed',
        'Swallows the error and returns 0',
        'Panics immediately on every call',
      ],
      answer: 0,
      explanation: 'The ? operator makes explicit error propagation concise and safe.',
    },
    {
      question: 'How does Rust represent a value that may be absent without null pointers?',
      options: ['Option<T> (Some(value) or None)', 'null / undefined', 'void*'],
      answer: 0,
      explanation: 'Option<T> forces callers to handle the None case explicitly at compile time.',
    },
    {
      question: 'Why is `vec.get(idx)` safer than `vec[idx]` for untrusted indexes?',
      options: [
        'vec.get(idx) returns Option<&T> (None if out of bounds) instead of panicking',
        'vec.get(idx) automatically appends zeros',
        'vec[idx] only works on strings',
      ],
      answer: 0,
      explanation: 'Returning Option avoids crashing on out-of-bounds input.',
    },
    {
      question: 'Why are Rust generics with trait bounds considered zero-cost abstractions?',
      options: [
        'The compiler monomorphizes specialized code per concrete type at compile time with zero virtual-dispatch overhead',
        'They skip type checking completely',
        'They run inside a JVM',
      ],
      answer: 0,
      explanation: 'Static dispatch produces the same optimized machine code as hand-written concrete functions.',
    },
    {
      question: 'When do Rust iterator adapters like `.filter()` and `.map()` actually execute?',
      options: [
        'Lazily, only when driven by a consumer like .collect(), .sum(), or a for loop',
        'Eagerly into a new Vec at every step',
        'Only inside unsafe blocks',
      ],
      answer: 0,
      explanation: 'Lazy iteration avoids unnecessary intermediate allocations.',
    },
    {
      question: 'Why must you use `Arc<T>` instead of `Rc<T>` when sharing ownership across OS threads?',
      options: [
        'Arc uses thread-safe atomic reference counting (Send + Sync), whereas Rc is strictly single-threaded',
        'Rc cannot store structs',
        'Arc skips reference counting altogether',
      ],
      answer: 0,
      explanation: 'Rust\'s Send and Sync traits prevent sharing non-atomic Rc across threads at compile time.',
    },
    {
      question: 'Which tool lints Rust code for common pitfalls and non-idiomatic patterns?',
      options: ['cargo clippy', 'cargo sleep', 'rustc --ignore'],
      answer: 0,
      explanation: 'Clippy provides hundreds of actionable lints for idiomatic, performant Rust.',
    },
    {
      question: 'Which command builds an optimized Rust binary for production use?',
      options: ['cargo build --release', 'cargo check', 'cargo new --opt'],
      answer: 0,
      explanation: 'The --release profile enables full LLVM optimizations.',
    },
    {
      question: 'What does `HashMap::entry(key).or_insert(0)` allow you to do concisely?',
      options: [
        'Look up a key once and insert a default value only if the key is missing, returning a mutable reference to it',
        'Delete all keys equal to 0',
        'Sort the HashMap alphabetically',
      ],
      answer: 0,
      explanation: 'The Entry API avoids double hash lookups when updating counters or grouped values.',
    },
  ],
  'laravel-fullstack': [
    {
      question: 'Which Artisan command creates a Model along with its Migration and Resource Controller in one step?',
      options: ['php artisan make:model Post -mcr', 'php artisan new:post --all', 'composer make:model Post'],
      answer: 0,
      explanation: 'The -m, -c, and -r flags generate the migration, controller, and resourceful CRUD methods together.',
    },
    {
      question: 'Why does Laravel require `@csrf` inside HTML POST forms?',
      options: [
        'To protect against Cross-Site Request Forgery by verifying a session-bound token on state-changing requests',
        'To compress form inputs before sending',
        'To encrypt the SQLite database file',
      ],
      answer: 0,
      explanation: 'VerifyCsrfToken middleware rejects POST/PUT/DELETE requests that lack a valid session CSRF token.',
    },
    {
      question: 'What problem does `Post::with("author")->get()` solve in Eloquent?',
      options: [
        'The N+1 query problem, by eager-loading related authors in 2 queries instead of 1 + N queries',
        'It deletes duplicate authors automatically',
        'It converts SQL tables to JSON files',
      ],
      answer: 0,
      explanation: 'Eager loading with with() batches relationship lookups into a single WHERE IN query.',
    },
    {
      question: 'Why should you define `$fillable` on an Eloquent model?',
      options: [
        'To prevent mass-assignment vulnerabilities by allow-listing which attributes can be set via create() or update()',
        'To make columns nullable in MySQL',
        'To speed up Blade template rendering',
      ],
      answer: 0,
      explanation: 'Without $fillable or $guarded, attackers could inject fields like is_admin=1 into request payloads.',
    },
    {
      question: 'What is the difference between `{{ $name }}` and `{!! $html !!}` in Blade?',
      options: [
        '{{ }} escapes HTML entities automatically to prevent XSS, whereas {!! !!} outputs raw unescaped HTML',
        'Both escape HTML identically',
        '{!! !!} only works for numbers',
      ],
      answer: 0,
      explanation: 'Always use {{ }} for user-supplied strings so scripts cannot execute in the browser.',
    },
    {
      question: 'Which Laravel feature lets you extract request validation and authorization rules out of controllers?',
      options: ['Form Request classes (php artisan make:request)', 'Blade components', 'Database seeders'],
      answer: 0,
      explanation: 'Form Request classes keep controllers slim and automatically return 422 JSON or redirect errors on failure.',
    },
    {
      question: 'How does Route Model Binding (`Route::get("/posts/{post}", ...)`) simplify controller code?',
      options: [
        'Laravel automatically queries the Post by ID (or slug) and returns 404 if not found before the controller runs',
        'It skips all database queries',
        'It disables middleware on that route',
      ],
      answer: 0,
      explanation: 'Implicit Route Model Binding eliminates repetitive findOrFail() boilerplate.',
    },
    {
      question: 'What is Laravel Sanctum primarily used for?',
      options: [
        'Lightweight API token authentication and SPA cookie-based authentication',
        'Compiling Tailwind CSS assets',
        'Sending SMS notifications',
      ],
      answer: 0,
      explanation: 'Sanctum provides simple personal access tokens for mobile/API clients and first-party SPA auth.',
    },
    {
      question: 'Why should `.env` values be accessed via `config("services.stripe.key")` instead of `env()` inside app code?',
      options: [
        'When `php artisan config:cache` is enabled in production, env() returns null outside config/ files',
        'config() encrypts every string with AES-256',
        'env() only works on Windows',
      ],
      answer: 0,
      explanation: 'Caching config merges config/*.php into one fast file and stops loading .env on every request.',
    },
    {
      question: 'What does `php artisan migrate:fresh --seed` do?',
      options: [
        'Drops all tables, re-runs every migration from scratch, and executes DatabaseSeeder (dev/testing only)',
        'Backs up production data to S3',
        'Optimizes Composer autoloader',
      ],
      answer: 0,
      explanation: 'Never run migrate:fresh on production — it drops every table before recreating them.',
    },
    {
      question: 'Which layer in Laravel runs before or after a controller to handle auth checks, logging, or rate limiting?',
      options: ['Middleware', 'Migrations', 'Factories'],
      answer: 0,
      explanation: 'Middleware wraps the HTTP request pipeline cleanly across route groups.',
    },
    {
      question: 'Why use Laravel Queues (`ShouldQueue`) for sending emails or generating PDFs?',
      options: [
        'To offload slow work to background workers so HTTP responses stay fast for users',
        'To bypass database validation',
        'To disable HTTPS on API routes',
      ],
      answer: 0,
      explanation: 'Async job queues prevent timeouts and keep page loads snappy under load.',
    },
    {
      question: 'What does an Eloquent API Resource (`php artisan make:resource`) provide?',
      options: [
        'A clean transformation layer controlling exactly which model fields are serialized to JSON',
        'Automatic SQL table indexing',
        'A CSS grid layout helper',
      ],
      answer: 0,
      explanation: 'API Resources prevent accidentally leaking sensitive columns like password hashes or internal flags.',
    },
    {
      question: 'Which helper hashes passwords safely in Laravel?',
      options: ['Hash::make($password)', 'md5($password)', 'base64_encode($password)'],
      answer: 0,
      explanation: 'Hash::make uses bcrypt or Argon2 with per-password salts, unlike fast broken hashes like MD5.',
    },
    {
      question: 'Which Artisan command warms route, config, and view caches for production deployment?',
      options: ['php artisan optimize', 'php artisan serve', 'php artisan tinker'],
      answer: 0,
      explanation: 'php artisan optimize caches configuration, routes, events, and views for maximum production speed.',
    },
  ],
  'cybersecurity-essentials': [
    {
      question: 'What is the most reliable defense against SQL Injection (SQLi)?',
      options: [
        'Parameterized queries / prepared statements that separate SQL code from user data',
        'Hiding the database table names in CSS',
        'Stripping spaces with string replace',
      ],
      answer: 0,
      explanation: 'Prepared statements bind user input strictly as data values, never executable SQL syntax.',
    },
    {
      question: 'How does Stored Cross-Site Scripting (XSS) execute malicious JavaScript?',
      options: [
        'Unsanitized user input is saved to the database and rendered as raw HTML in other users\' browsers',
        'An attacker guesses your Wi-Fi password',
        'A server runs out of disk space',
      ],
      answer: 0,
      explanation: 'Context-aware output encoding (escaping HTML) plus Content-Security-Policy (CSP) stops XSS.',
    },
    {
      question: 'Which cookie flags best protect a session cookie from JavaScript theft and MITM interception?',
      options: ['HttpOnly, Secure, and SameSite=Lax (or Strict)', 'Public and Expires=never', 'None of the above'],
      answer: 0,
      explanation: 'HttpOnly blocks document.cookie access (XSS), Secure enforces HTTPS, and SameSite mitigates CSRF.',
    },
    {
      question: 'Why must passwords be stored using Argon2id, bcrypt, or PBKDF2 instead of SHA-256?',
      options: [
        'Password hashing algorithms are intentionally slow and salted, resisting GPU brute-force attacks',
        'SHA-256 cannot hash strings longer than 8 characters',
        'bcrypt is reversible so admins can read passwords',
      ],
      answer: 0,
      explanation: 'Fast hashes like SHA-256 allow billions of guesses per second on modern GPUs if a DB leaks.',
    },
    {
      question: 'What is an IDOR (Insecure Direct Object Reference) vulnerability?',
      options: [
        'Changing an ID in a URL or request (e.g. /orders/102) lets a user access another user\'s data due to missing authorization checks',
        'Using an outdated CSS framework',
        'Forgetting to add alt text to images',
      ],
      answer: 0,
      explanation: 'Always enforce server-side ownership checks (e.g. WHERE id = ? AND user_id = current_user).',
    },
    {
      question: 'Why should `.env` files never be committed to Git repositories?',
      options: [
        'Secrets in Git history remain exposed to anyone with repo access (or public scanners within seconds)',
        'Git cannot track files starting with a dot',
        '.env files break npm install',
      ],
      answer: 0,
      explanation: 'Keep .env in .gitignore and rotate any leaked key immediately — deleting it in a later commit does not erase Git history.',
    },
    {
      question: 'What does a strict `Content-Security-Policy` (CSP) header help prevent?',
      options: [
        'Execution of unauthorized inline or third-party scripts even if an XSS injection occurs',
        'Slow SQL queries',
        'DNS propagation delays',
      ],
      answer: 0,
      explanation: 'CSP acts as defense-in-depth by restricting which origins are allowed to load scripts, styles, and frames.',
    },
    {
      question: 'What is the difference between Authentication and Authorization?',
      options: [
        'Authentication verifies WHO you are; Authorization verifies WHAT you are allowed to do',
        'They are exact synonyms',
        'Authorization happens only on the frontend',
      ],
      answer: 0,
      explanation: 'A logged-in user (authenticated) still must be authorized before accessing admin routes or other users\' records.',
    },
    {
      question: 'Why should secret token comparisons use `hmac.compare_digest` / `crypto.timingSafeEqual`?',
      options: [
        'To prevent timing side-channel attacks that leak secret bytes based on comparison duration',
        'Because == does not work on strings',
        'To compress the token',
      ],
      answer: 0,
      explanation: 'Constant-time comparison takes the same time regardless of where two strings first differ.',
    },
    {
      question: 'What does rate limiting on `/api/login` primarily defend against?',
      options: [
        'Credential stuffing and brute-force password guessing attacks',
        'SQL syntax errors',
        'Broken CSS media queries',
      ],
      answer: 0,
      explanation: 'Throttling repeated login attempts per IP/account slows automated password spraying dramatically.',
    },
    {
      question: 'Why is validating user input ONLY in frontend JavaScript unsafe?',
      options: [
        'Attackers can bypass the browser completely using curl, Postman, or modified requests',
        'JavaScript cannot run regular expressions',
        'Browsers disable validation on HTTPS',
      ],
      answer: 0,
      explanation: 'Frontend validation is for UX; security validation and authorization must always be enforced on the server.',
    },
    {
      question: 'What is the Principle of Least Privilege?',
      options: [
        'Granting each user, service, and API token only the minimum permissions required for its job',
        'Giving every developer root SSH access for convenience',
        'Storing all services under one admin password',
      ],
      answer: 0,
      explanation: 'Least privilege limits blast radius if a single account, container, or API key is compromised.',
    },
    {
      question: 'What does HTTPS (TLS) protect in transit?',
      options: [
        'Confidentiality (encryption), integrity (tamper detection), and server identity (certificates) between client and server',
        'Only image files, not JSON payloads',
        'SQL injection inside the database',
      ],
      answer: 0,
      explanation: 'TLS prevents eavesdropping and packet modification on public Wi-Fi and intermediate networks.',
    },
    {
      question: 'What is SSRF (Server-Side Request Forgery)?',
      options: [
        'Tricking a backend server into making HTTP requests to internal/private addresses like 169.254.169.254 or localhost',
        'A typo in a React component',
        'Forgetting to minify JavaScript',
      ],
      answer: 0,
      explanation: 'Validate and allow-list outbound URLs and block private IP ranges whenever a server fetches user-supplied URLs.',
    },
    {
      question: 'What is the first thing you should do if an API key or database password is accidentally pushed to a public GitHub repo?',
      options: [
        'Revoke and rotate the leaked credential immediately, then scrub history and audit access logs',
        'Just push a second commit deleting the line and keep the same key',
        'Rename the repository and do nothing else',
      ],
      answer: 0,
      explanation: 'Automated bots scrape public GitHub commits within seconds — assume any pushed secret is compromised immediately.',
    },
  ],
  'tailwind-ui': [
    {
      question: 'How does Tailwind CSS handle responsive breakpoints like `md:grid-cols-3`?',
      options: [
        'Mobile-first: unprefixed utilities apply to all screens, and `md:` applies from 768px and wider',
        'Desktop-first: `md:` only applies to screens smaller than 768px',
        'It requires writing separate @media CSS files manually',
      ],
      answer: 0,
      explanation: 'Tailwind uses min-width media queries, so you design for mobile first and layer on larger breakpoints.',
    },
    {
      question: 'Why does Tailwind CSS ship very small production CSS bundles?',
      options: [
        'It scans your source files and generates only the utility classes you actually used',
        'It deletes all CSS colors at runtime',
        'It converts CSS into PNG images',
      ],
      answer: 0,
      explanation: 'Just-In-Time (JIT) scanning tree-shakes unused utilities automatically.',
    },
    {
      question: 'What does `flex items-center justify-between` do on a horizontal container?',
      options: [
        'Vertically centers children and pushes the first and last items to opposite horizontal edges',
        'Stacks items vertically with zero gap',
        'Hides overflowing text',
      ],
      answer: 0,
      explanation: 'In a flex row, `items-center` aligns along the cross-axis (vertical) and `justify-between` spreads along the main axis.',
    },
    {
      question: 'Why should you avoid constructing dynamic Tailwind class names like ``bg-${color}-500``?',
      options: [
        'Tailwind scans source files statically as plain strings, so concatenated class names will not be generated',
        'JavaScript template literals are forbidden in HTML',
        'It breaks dark mode only on Safari',
      ],
      answer: 0,
      explanation: 'Always write complete static class names (e.g. a lookup map object) so Tailwind detects them at build time.',
    },
    {
      question: 'What is the purpose of `group` and `group-hover:translate-x-1`?',
      options: [
        'Style a child element whenever its parent `group` container is hovered',
        'Group multiple CSS files into one zip',
        'Disable pointer events on buttons',
      ],
      answer: 0,
      explanation: 'Parent-state styling with `group` and `group-hover:` keeps interactive cards clean without custom JS.',
    },
    {
      question: 'How do you preserve keyboard accessibility while removing the default browser focus outline in Tailwind?',
      options: [
        'Use `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500` so keyboard users still see a clear focus ring',
        'Use `outline-none` alone with no replacement',
        'Set `tabindex="-1"` on every button',
      ],
      answer: 0,
      explanation: 'Never remove focus indicators without a visible `focus-visible:ring-*` replacement for keyboard navigation.',
    },
    {
      question: 'In Tailwind CSS v4, how do you define custom theme design tokens directly in CSS?',
      options: ['Using the `@theme { --color-brand: #2563eb; }` directive in your CSS file', 'Editing node_modules directly', 'Writing inline XML'],
      answer: 0,
      explanation: 'Tailwind v4 replaces much of tailwind.config.js with CSS-first `@theme` variables.',
    },
    {
      question: 'What does `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3` create?',
      options: [
        'A 1-column mobile grid that expands to 2 columns on tablets and 3 columns on desktops with 1.5rem spacing',
        'A fixed 3-column layout that overflows on phones',
        'A single horizontal scrolling row',
      ],
      answer: 0,
      explanation: 'Responsive grid columns with `gap-*` adapt cleanly across every viewport width.',
    },
    {
      question: 'What does `line-clamp-2` do on a card description paragraph?',
      options: [
        'Truncates multi-line text cleanly after 2 lines with an ellipsis',
        'Adds 2px borders around every word',
        'Converts text to 2 columns',
      ],
      answer: 0,
      explanation: 'Line clamping keeps card grids aligned even when descriptions vary in length.',
    },
    {
      question: 'When should you extract a reusable UI pattern in a Tailwind + React/Astro project?',
      options: [
        'Extract a reusable component (e.g. `<Button />` or `<Card />`) instead of duplicating long utility strings or overusing `@apply`',
        'Copy-paste 25 classes into 40 files',
        'Put every single class into `@apply`',
      ],
      answer: 0,
      explanation: 'Component extraction keeps a single source of truth for markup, accessibility attributes, and styles.',
    },
    {
      question: 'What does `sr-only` do in Tailwind CSS?',
      options: [
        'Visually hides an element while keeping it accessible to screen readers',
        'Deletes the element from the DOM',
        'Shows the element only on dark mode',
      ],
      answer: 0,
      explanation: '`sr-only` is essential for accessible icon-only buttons and skip-to-content links.',
    },
    {
      question: 'How does `space-y-4` differ from `gap-4`?',
      options: [
        '`gap-4` works on flex/grid containers cleanly even with wrapping; `space-y-4` adds top margin to every child except the first',
        'They are identical in wrapped grids',
        '`gap-4` only works on tables',
      ],
      answer: 0,
      explanation: 'Prefer `flex flex-col gap-4` or `grid gap-4` for predictable spacing without margin edge cases.',
    },
    {
      question: 'What does `min-h-11` (`44px`) help satisfy on mobile buttons?',
      options: [
        'Accessible touch-target sizing so mobile users can tap comfortably without mis-clicks',
        'Maximum text length validation',
        'Automatic image compression',
      ],
      answer: 0,
      explanation: 'WCAG and mobile HIG recommend at least 44x44px touch targets for interactive controls.',
    },
    {
      question: 'How do you style an input based on a sibling checkbox state in Tailwind?',
      options: ['Add `peer` on the checkbox and `peer-checked:...` on the following sibling', 'Use `group-checked:` on the checkbox', 'Use `hover:` on the body'],
      answer: 0,
      explanation: 'The `peer` modifier lets subsequent siblings react to `:checked`, `:invalid`, or `:focus` states without JavaScript.',
    },
    {
      question: 'What does `backdrop-blur-md bg-white/80` produce on a sticky navbar?',
      options: [
        'A frosted-glass translucent header that softly blurs scrolling content behind it',
        'A completely opaque black bar',
        'A drop shadow with no background',
      ],
      answer: 0,
      explanation: 'Combining opacity (`bg-white/80`) with `backdrop-blur-*` creates modern glassmorphism headers.',
    },
  ],
  'cloud-devops': [
    {
      question: 'What is the role of Nginx as a reverse proxy in front of a backend API (Node, Python, or Go)?',
      options: [
        'Terminates HTTPS/TLS, serves static files directly, compresses responses, and forwards `/api/` traffic to localhost',
        'Replaces the SQL database',
        'Compiles TypeScript inside the browser',
      ],
      answer: 0,
      explanation: 'Nginx excels at TLS termination, static file delivery, and proxying cleanly to internal app ports.',
    },
    {
      question: 'Why should backend services bind to `127.0.0.1:8787` instead of `0.0.0.0:8787` when sitting behind Nginx?',
      options: [
        'So only Nginx on the same machine can reach the backend port, preventing direct unencrypted external access',
        'Because `0.0.0.0` disables SQLite',
        'Because `127.0.0.1` doubles CPU speed',
      ],
      answer: 0,
      explanation: 'Binding to loopback ensures all public traffic passes through Nginx TLS and security headers.',
    },
    {
      question: 'What does `Restart=always` inside a `systemd` service unit guarantee?',
      options: [
        'If the API process crashes or exits unexpectedly, systemd automatically restarts it within seconds',
        'The server reboots every hour',
        'Git pushes run automatically',
      ],
      answer: 0,
      explanation: 'Systemd supervises long-running daemons and brings them back on crashes and server reboots.',
    },
    {
      question: 'Which command checks Nginx configuration syntax BEFORE reloading production traffic?',
      options: ['nginx -t', 'nginx --force-restart', 'systemctl kill nginx'],
      answer: 0,
      explanation: 'Always run `nginx -t` first so a typo never takes down live traffic on reload.',
    },
    {
      question: 'What is the difference between `systemctl reload nginx` and `systemctl restart nginx`?',
      options: [
        '`reload` applies config changes gracefully without dropping active connections; `restart` stops and starts the process',
        'They do the exact same thing',
        '`reload` clears the Linux firewall',
      ],
      answer: 0,
      explanation: 'Graceful reloads enable zero-downtime Nginx configuration updates.',
    },
    {
      question: 'What is the purpose of a CI/CD pipeline (such as GitHub Actions) on push to `main`?',
      options: [
        'Automatically install dependencies, run tests/builds, and deploy verified artifacts without manual copy-paste errors',
        'Replace version control completely',
        'Disable HTTPS checks',
      ],
      answer: 0,
      explanation: 'CI/CD catches broken builds early and makes deployments repeatable and auditable.',
    },
    {
      question: 'Which DNS record maps a domain name like `devpath.jpsoriano.dev` to an IPv4 server address?',
      options: ['An `A` record', 'An `MX` record', 'A `TXT` record'],
      answer: 0,
      explanation: '`A` records map hostnames to IPv4 addresses (`AAAA` for IPv6, `CNAME` for aliases).',
    },
    {
      question: 'Why should SSH servers disable password authentication in favor of SSH keys (`PasswordAuthentication no`)?',
      options: [
        'Bots constantly brute-force SSH passwords; cryptographic SSH keys make password-guessing attacks impossible',
        'SSH keys compress HTML files',
        'Linux does not support user passwords',
      ],
      answer: 0,
      explanation: 'Key-based SSH auth plus UFW firewall rules (allowing only ports 22, 80, 443) dramatically harden any VPS.',
    },
    {
      question: 'Which command inspects live logs of a `systemd` service named `devpath-api`?',
      options: ['journalctl -u devpath-api -f', 'cat /etc/passwd', 'ls -la /tmp'],
      answer: 0,
      explanation: '`journalctl -u <service> -f` streams stdout/stderr logs in real time for fast debugging.',
    },
    {
      question: 'What does `rsync -az --delete dist/ root@server:/var/www/app/` do?',
      options: [
        'Transfers only changed files compressed over SSH and removes stale files on the server that no longer exist in `dist/`',
        'Deletes the local `dist/` folder',
        'Restarts PostgreSQL automatically',
      ],
      answer: 0,
      explanation: 'Rsync delta syncs make static frontend deploys fast and keep the web root clean.',
    },
    {
      question: 'Why use a `systemd` timer (or cron) running SQLite online `.backup()` instead of raw `cp` while a database is active?',
      options: [
        'SQLite online backup creates a consistent snapshot even during concurrent writes, avoiding corrupted backup files',
        '`cp` cannot copy files larger than 1 MB',
        'Online backups skip table indexes',
      ],
      answer: 0,
      explanation: 'Using SQLite\'s backup API guarantees transactionally consistent snapshots.',
    },
    {
      question: 'What does `ufw allow 80,443/tcp` followed by `ufw enable` accomplish?',
      options: [
        'Allows HTTP/HTTPS (and SSH if allowed) while blocking unsolicited traffic to all other ports by default',
        'Opens every TCP port to the internet',
        'Installs Let\'s Encrypt certificates',
      ],
      answer: 0,
      explanation: 'Always allow SSH (port 22) BEFORE enabling UFW so you do not lock yourself out.',
    },
    {
      question: 'Why should immutable hashed assets under `/_astro/` carry `Cache-Control: public, immutable` with a 1-year expiry?',
      options: [
        'Browsers cache them locally without re-downloading because every code change produces a brand-new filename hash',
        'So HTML pages never update',
        'To disable gzip compression',
      ],
      answer: 0,
      explanation: 'Long-term caching of content-hashed assets speeds up repeat visits while guaranteeing instant updates on deploy.',
    },
    {
      question: 'What is a health check endpoint like `GET /api/health` used for?',
      options: [
        'Letting uptime monitors, load balancers, and deploy scripts verify that the service is up and responding',
        'Resetting user passwords',
        'Serving static CSS',
      ],
      answer: 0,
      explanation: 'Simple 200 OK health checks catch outages immediately and gate automated rollouts.',
    },
    {
      question: 'How do Let\'s Encrypt SSL certificates stay valid without manual renewal every 90 days?',
      options: [
        'Certbot installs an automated `systemd` timer/cron job that renews certificates before expiry and reloads Nginx',
        'They never expire',
        'Browsers renew them automatically',
      ],
      answer: 0,
      explanation: 'Run `certbot renew --dry-run` to confirm auto-renewal works cleanly.',
    },
  ],
  'kotlin-android': [
    {
      question: 'How does Kotlin prevent NullPointerExceptions at compile time?',
      options: [
        'Types are non-nullable by default (`String`); nullable types must be explicitly marked `String?` and safely handled with `?.` or `?:`',
        'Kotlin deletes all null values at runtime',
        'Kotlin does not support strings',
      ],
      answer: 0,
      explanation: 'Compile-time null safety eliminates the most common crash category in Android apps.',
    },
    {
      question: 'What is the difference between `val` and `var` in Kotlin?',
      options: [
        '`val` is a read-only (immutable reference) binding; `var` can be reassigned',
        '`var` is constant and `val` is mutable',
        'They are identical',
      ],
      answer: 0,
      explanation: 'Prefer `val` by default for safer, more predictable Android state.',
    },
    {
      question: 'What does a Kotlin `data class User(val id: Int, val name: String)` generate automatically?',
      options: [
        '`equals()`, `hashCode()`, `toString()`, `copy()`, and destructuring `componentN()` functions',
        'A full SQLite table and REST server',
        'An XML layout file',
      ],
      answer: 0,
      explanation: 'Data classes remove dozens of lines of Java boilerplate and work cleanly with immutable UI state.',
    },
    {
      question: 'In Jetpack Compose, why must UI state inside a composable be wrapped in `remember { mutableStateOf(...) }`?',
      options: [
        'So Compose preserves the value across recompositions and automatically redraws only what depends on it when it changes',
        'To save it permanently to Google Drive',
        'To disable touch events',
      ],
      answer: 0,
      explanation: 'Without `remember`, the state resets to its initial value on every recomposition.',
    },
    {
      question: 'Why should network or database calls NEVER run on Android\'s Main (UI) thread?',
      options: [
        'Blocking the Main thread freezes animations and triggers an ANR (Application Not Responding) crash',
        'The Main thread cannot read JSON',
        'Android disables Wi-Fi on the Main thread',
      ],
      answer: 0,
      explanation: 'Use Kotlin Coroutines (`withContext(Dispatchers.IO)`) to keep I/O off the UI thread.',
    },
    {
      question: 'Why should screen state live in a `ViewModel` (`StateFlow`) instead of only inside a composable?',
      options: [
        '`ViewModel` survives configuration changes like screen rotation and separates business logic from UI rendering',
        'Composables cannot render text without a ViewModel',
        'ViewModels run on the backend server',
      ],
      answer: 0,
      explanation: 'Pairing `ViewModel` + `StateFlow` + `collectAsStateWithLifecycle()` is the modern Android architecture standard.',
    },
    {
      question: 'What is the Elvis operator (`?:`) used for in Kotlin?',
      options: [
        'Providing a fallback value when a nullable expression evaluates to `null` (e.g. `user?.name ?: "Guest"`)',
        'Throwing a syntax error on every string',
        'Multiplying two integers',
      ],
      answer: 0,
      explanation: 'The Elvis operator keeps null-handling concise and expressive.',
    },
    {
      question: 'Which Jetpack Compose layout efficiently renders a scrollable list of 1,000 items without lagging?',
      options: ['LazyColumn', 'Column with verticalScroll', 'Box'],
      answer: 0,
      explanation: '`LazyColumn` composes and lays out only the items currently visible on screen.',
    },
    {
      question: 'What is Room used for in Android development?',
      options: [
        'A type-safe SQLite persistence library with compile-time SQL verification and Flow/Coroutines support',
        'Drawing 3D OpenGL shaders',
        'Sending push notifications',
      ],
      answer: 0,
      explanation: 'Room validates your SQL queries at compile time and maps rows cleanly into Kotlin data classes.',
    },
    {
      question: 'Why is `viewModelScope.launch` safer than `GlobalScope.launch` for coroutines?',
      options: [
        '`viewModelScope` automatically cancels running coroutines when the ViewModel is cleared, preventing memory leaks',
        '`GlobalScope` cannot make HTTP requests',
        '`viewModelScope` runs on the GPU',
      ],
      answer: 0,
      explanation: 'Structured concurrency ensures background work stops cleanly when the user leaves a screen.',
    },
    {
      question: 'What is State Hoisting in Jetpack Compose?',
      options: [
        'Moving state up to a caller and passing `(value, onValueChange)` down so child composables stay stateless and reusable',
        'Storing every variable in a global static map',
        'Converting Kotlin to XML',
      ],
      answer: 0,
      explanation: 'Stateless hoisted composables are easy to preview, test, and reuse across screens.',
    },
    {
      question: 'Which library is the standard declarative HTTP client for calling REST APIs in Kotlin/Android?',
      options: ['Retrofit (or Ktor Client)', 'SQLiteOpenHelper', 'Gradle Wrapper'],
      answer: 0,
      explanation: 'Retrofit maps typed Kotlin `suspend` interface methods cleanly onto REST endpoints with JSON serialization.',
    },
    {
      question: 'Why does Google Play require an `.aab` (Android App Bundle) instead of a universal `.apk` for new releases?',
      options: [
        'Google Play generates optimized per-device APKs (ABI, screen density, language), shrinking user download sizes',
        '`.aab` files skip code signing',
        '`.apk` files cannot run on Android 14',
      ],
      answer: 0,
      explanation: 'App Bundles reduce download size by delivering only the resources each user\'s phone needs.',
    },
    {
      question: 'What does a `sealed interface UiState` enable when combined with Kotlin\'s `when` expression?',
      options: [
        'Exhaustive compile-time handling of every state (Loading, Success, Error) without needing an unsafe `else` branch',
        'Automatic network retries',
        'Dynamic reflection at runtime',
      ],
      answer: 0,
      explanation: 'Sealed hierarchies guarantee the compiler reminds you whenever a new UI state is added.',
    },
    {
      question: 'Why must your Android upload keystore (`.jks`) NEVER be committed to a public Git repo?',
      options: [
        'Anyone with your keystore and passwords can sign malicious updates impersonating your app',
        'Git cannot store binary files',
        'Gradle deletes `.jks` files on build',
      ],
      answer: 0,
      explanation: 'Keep `.jks` files out of Git and store signing credentials safely in encrypted CI secrets.',
    },
  ],
  'vue-nuxt': [
      {
          "question": "Which Vue 3 function creates a reactive reference for primitive values like numbers or strings?",
          "options": [
              "ref()",
              "defineProps()",
              "useRoute()"
          ],
          "answer": 0,
          "explanation": "`ref()` wraps primitives in a reactive object accessed via `.value` in script and auto-unwrapped in templates."
      },
      {
          "question": "What does `@submit.prevent=\"save\"` do in Vue?",
          "options": [
              "Calls `event.preventDefault()` before running `save`",
              "Blocks the form from ever submitting",
              "Validates all inputs automatically"
          ],
          "answer": 0,
          "explanation": "The `.prevent` modifier prevents default browser page reload on form submit."
      },
      {
          "question": "How should a child component notify its parent of a user action in Vue 3?",
          "options": [
              "Emit a typed event with `defineEmits`",
              "Mutate the parent prop directly",
              "Reload `window.location`"
          ],
          "answer": 0,
          "explanation": "Mutating props directly breaks reactivity ownership; emit events to let the parent update state."
      },
      {
          "question": "When should you prefer `computed` over `watch`?",
          "options": [
              "When deriving a synchronous cached value from reactive state",
              "When sending POST requests to an API",
              "When registering global keyboard shortcuts"
          ],
          "answer": 0,
          "explanation": "`computed` caches its result until dependencies change and keeps code declarative."
      },
      {
          "question": "What is a Vue Composable?",
          "options": [
              "A reusable function encapsulating stateful reactive logic using Composition API",
              "A CSS preprocessor plugin",
              "A database migration script"
          ],
          "answer": 0,
          "explanation": "Composables replace legacy Vue 2 mixins with clean, typed, tree-shakeable functions."
      },
      {
          "question": "What does returning `\"/login\"` inside `router.beforeEach` do?",
          "options": [
              "Redirects navigation to `/login`",
              "Throws a 500 server error",
              "Caches the current route"
          ],
          "answer": 0,
          "explanation": "Returning a route path in a navigation guard cleanly redirects unauthenticated users."
      },
      {
          "question": "Which library is the official state management solution for Vue 3?",
          "options": [
              "Pinia",
              "Redux Toolkit",
              "jQuery Store"
          ],
          "answer": 0,
          "explanation": "Pinia replaced Vuex as Vue 3's official, fully typed, lightweight store."
      },
      {
          "question": "How are routes created in Nuxt 3?",
          "options": [
              "Automatically from `.vue` files inside the `pages/` directory",
              "Only inside a manual JSON manifest",
              "Via Apache `.htaccess` files"
          ],
          "answer": 0,
          "explanation": "File-based routing in `pages/` generates typed Vue Router routes automatically."
      },
      {
          "question": "Why does Nuxt provide `useFetch` instead of using raw `fetch` directly in setup?",
          "options": [
              "It deduplicates SSR requests and transfers the payload cleanly to the client",
              "Raw `fetch` does not exist in Node.js",
              "It encrypts URLs automatically"
          ],
          "answer": 0,
          "explanation": "`useFetch` runs on the server and serializes the payload into HTML so the client skips duplicate requests."
      },
      {
          "question": "Where do backend API routes live in a Nuxt 3 project?",
          "options": [
              "`server/api/`",
              "`public/api/`",
              "`assets/routes/`"
          ],
          "answer": 0,
          "explanation": "Files inside `server/api/` are compiled by Nitro into standalone server endpoints."
      }
  ],
  'data-science-ml': [
      {
          "question": "Why is NumPy vectorization dramatically faster than Python loops?",
          "options": [
              "Operations run in contiguous C memory without per-element Python interpreter overhead",
              "It skips floating-point arithmetic",
              "It automatically uses SQL"
          ],
          "answer": 0,
          "explanation": "NumPy stores homogeneous typed arrays in contiguous memory and loops inside compiled C/BLAS routines."
      },
      {
          "question": "Which Pandas accessor selects rows and columns by label?",
          "options": [
              ".loc[]",
              ".push()",
              ".queryById()"
          ],
          "answer": 0,
          "explanation": "`.loc[row_selector, col_selector]` selects explicitly by label; `.iloc` selects by integer position."
      },
      {
          "question": "Why is median imputation often safer than mean imputation for skewed income data?",
          "options": [
              "Extreme outliers distort the mean far more than the median",
              "Median is always zero",
              "Mean does not work on floats"
          ],
          "answer": 0,
          "explanation": "A few extreme values pull the mean upward, while the median stays robust."
      },
      {
          "question": "What should you inspect first during Exploratory Data Analysis (EDA)?",
          "options": [
              "Row counts, missingness, distributions, and target class balance",
              "Hyperparameter grids for neural networks",
              "Docker image size"
          ],
          "answer": 0,
          "explanation": "Understanding data quality and class imbalance prevents wasted modeling effort."
      },
      {
          "question": "What causes data leakage during preprocessing?",
          "options": [
              "Fitting a scaler or imputer on the full dataset before splitting train and test sets",
              "Setting `random_state=42`",
              "Using `stratify=y`"
          ],
          "answer": 0,
          "explanation": "Computing global mean/std across test rows leaks test distribution information into training."
      },
      {
          "question": "What does Logistic Regression output for binary classification?",
          "options": [
              "Predicted class probabilities between 0 and 1 via the sigmoid function",
              "Unbounded negative infinity values",
              "K-means cluster centroids"
          ],
          "answer": 0,
          "explanation": "Logistic Regression models log-odds and maps them through the sigmoid curve to `[0, 1]`."
      },
      {
          "question": "What is the main benefit of `sklearn.pipeline.Pipeline`?",
          "options": [
              "Chains preprocessing and modeling into one leak-free, deployable object",
              "Replaces Python with C++",
              "Eliminates the need for test data"
          ],
          "answer": 0,
          "explanation": "Pipelines ensure fit-transform happens strictly inside each CV fold and during production inference."
      },
      {
          "question": "Which model family is typically strongest out-of-the-box on tabular business data?",
          "options": [
              "Gradient Boosted Decision Trees (LightGBM / XGBoost / HistGradientBoosting)",
              "Single unpruned decision tree",
              "Random guessing"
          ],
          "answer": 0,
          "explanation": "Boosted trees capture non-linear feature interactions cleanly with minimal tuning."
      },
      {
          "question": "Why is accuracy a poor metric for a 1% fraud detection dataset?",
          "options": [
              "Predicting \"not fraud\" for every row gets 99% accuracy while catching 0% of fraud",
              "Accuracy cannot be computed on binary labels",
              "Precision is always equal to accuracy"
          ],
          "answer": 0,
          "explanation": "Recall and Precision-Recall AUC directly measure how well rare positives are detected."
      },
      {
          "question": "Why do we use Stratified K-Fold CV on classification problems?",
          "options": [
              "Preserves the target class ratio in every validation fold",
              "Makes datasets 5x smaller permanently",
              "Skips feature scaling"
          ],
          "answer": 0,
          "explanation": "Stratification ensures minority classes appear proportionally in every fold."
      }
  ],
  'kubernetes-sre': [
      {
          "question": "What is the smallest deployable unit in Kubernetes?",
          "options": [
              "A Pod",
              "A Cluster",
              "A Helm chart"
          ],
          "answer": 0,
          "explanation": "A Pod wraps one or more tightly coupled containers sharing network and storage namespaces."
      },
      {
          "question": "How does Kubernetes perform a RollingUpdate by default?",
          "options": [
              "Gradually creates new Pods and verifies readiness before terminating old Pods",
              "Deletes all Pods simultaneously first",
              "Restarts the host VM"
          ],
          "answer": 0,
          "explanation": "Rolling updates keep replicas serving traffic continuously during deployments."
      },
      {
          "question": "Why do you put a Service in front of Deployment Pods?",
          "options": [
              "Pod IPs change on restart, while a Service provides stable DNS and load balancing",
              "Services compile Dockerfiles",
              "Pods cannot listen on TCP ports"
          ],
          "answer": 0,
          "explanation": "Services track healthy Pod endpoints dynamically using label selectors."
      },
      {
          "question": "Why should raw Kubernetes Secret YAML files never be committed to Git?",
          "options": [
              "Base64 is trivial encoding, not encryption — anyone with repo access can decode it",
              "YAML does not support base64",
              "kubectl rejects files from Git"
          ],
          "answer": 0,
          "explanation": "Encrypt secrets at rest and sync them from Vault, AWS Secrets Manager, or Sealed Secrets."
      },
      {
          "question": "What happens when a Pod fails its `readinessProbe`?",
          "options": [
              "Kubernetes removes the Pod from Service endpoints until it recovers",
              "Kubernetes deletes the entire Namespace",
              "Kubernetes scales replicas to zero"
          ],
          "answer": 0,
          "explanation": "Failing readiness stops traffic from hitting an unready Pod without needlessly killing it."
      },
      {
          "question": "What does exit code 137 (`OOMKilled`) mean on a container?",
          "options": [
              "The container exceeded its memory limit and was terminated by the Linux kernel OOM killer",
              "The container exited cleanly",
              "DNS lookup timed out"
          ],
          "answer": 0,
          "explanation": "Inspect memory usage profiles and tune limits or fix leaks when seeing `OOMKilled`."
      },
      {
          "question": "What must be set on a Deployment before CPU-based HPA can calculate utilization?",
          "options": [
              "Container `resources.requests`",
              "Node SSH keys",
              "A public IP on every Pod"
          ],
          "answer": 0,
          "explanation": "HPA compares live usage from metrics-server against the Pod's requested CPU."
      },
      {
          "question": "Why are StatefulSets used instead of Deployments for clustered databases?",
          "options": [
              "They provide stable pod identities (`db-0`, `db-1`) and dedicated persistent volumes",
              "They disable TLS",
              "They skip container images"
          ],
          "answer": 0,
          "explanation": "StatefulSets preserve ordinal hostnames and bind each replica to its own PVC."
      },
      {
          "question": "What does a Kubernetes `NetworkPolicy` control?",
          "options": [
              "Which Pods and namespaces are allowed to send or receive network traffic",
              "Git branch merge rules",
              "Docker registry billing"
          ],
          "answer": 0,
          "explanation": "NetworkPolicies enforce zero-trust east-west firewalling between Pods."
      },
      {
          "question": "What is the core principle of GitOps?",
          "options": [
              "Git is the single source of truth and a controller reconciles cluster state automatically",
              "Engineers SSH into nodes to edit YAML",
              "Manual FTP uploads replace CI"
          ],
          "answer": 0,
          "explanation": "GitOps tools like Argo CD detect drift and keep clusters auditable and reproducible."
      }
  ],
  'qa-testing': [
      {
          "question": "Why should E2E browser tests focus on critical user journeys rather than every tiny edge case?",
          "options": [
              "E2E tests are slower and more expensive than unit/integration tests",
              "Browsers cannot run more than 5 tests",
              "Unit tests cannot test math"
          ],
          "answer": 0,
          "explanation": "Test edge-case logic fast in unit tests and reserve E2E for end-to-end signup, checkout, and core flows."
      },
      {
          "question": "What does the AAA pattern stand for in unit testing?",
          "options": [
              "Arrange, Act, Assert",
              "Async, Await, Apply",
              "Auth, API, Audit"
          ],
          "answer": 0,
          "explanation": "Arrange sets inputs, Act executes the unit, and Assert verifies the expected output."
      },
      {
          "question": "Why should unit tests avoid calling real third-party payment APIs?",
          "options": [
              "External networks make tests slow, flaky, and risky to real billing state",
              "Vitest blocks all HTTP calls",
              "JSON cannot be parsed in tests"
          ],
          "answer": 0,
          "explanation": "Stub external boundaries at the edge and test real integration against sandbox environments separately."
      },
      {
          "question": "Which HTTP status codes should an auth-protected API test verify for unauthenticated requests?",
          "options": [
              "401 Unauthorized",
              "200 OK",
              "301 Moved Permanently"
          ],
          "answer": 0,
          "explanation": "Verifying 401/403 guards catches accidental auth regressions before deployment."
      },
      {
          "question": "Which Playwright locator is most resilient to UI refactors?",
          "options": [
              "`page.getByRole(\"button\", { name: \"Submit\" })`",
              "`page.locator(\"div > div:nth-child(4) > button\")`",
              "`page.locator(\".mt-4.px-3\")`"
          ],
          "answer": 0,
          "explanation": "Accessible role locators mirror how real users and screen readers find elements."
      },
      {
          "question": "Why are fixed `waitForTimeout(3000)` calls an anti-pattern in E2E tests?",
          "options": [
              "They slow down fast runs and still flake whenever CI is slightly slower than 3 seconds",
              "Playwright throws a syntax error",
              "They skip assertions"
          ],
          "answer": 0,
          "explanation": "Web-first assertions poll intelligently and succeed the instant the UI reaches the expected state."
      },
      {
          "question": "What problem does the Page Object Model solve in large E2E suites?",
          "options": [
              "Centralizes UI selectors so a markup change only needs updating in one place",
              "Replaces Git version control",
              "Compiles TypeScript into WebAssembly"
          ],
          "answer": 0,
          "explanation": "POM eliminates duplicated locator code across dozens of test specs."
      },
      {
          "question": "How can you test how your UI handles a 500 API error in Playwright without breaking the real server?",
          "options": [
              "Intercept the request with `page.route()` and fulfill with status 500",
              "Shut down the production database",
              "Delete the frontend component"
          ],
          "answer": 0,
          "explanation": "Route interception lets you deterministically test error UX and retry flows."
      },
      {
          "question": "What does visual regression testing catch that functional assertions often miss?",
          "options": [
              "Broken CSS layouts, clipped text, overlapping elements, and missing fonts",
              "SQL syntax errors",
              "Server memory leaks"
          ],
          "answer": 0,
          "explanation": "Screenshot diffs catch visual regressions automatically across viewports."
      },
      {
          "question": "What does API contract/schema testing prevent?",
          "options": [
              "Silent breaking changes between backend JSON payloads and frontend consumers",
              "Browser cache expiration",
              "DNS propagation delays"
          ],
          "answer": 0,
          "explanation": "Schema assertions guarantee required fields and types never drift unexpectedly."
      }
  ],
};
