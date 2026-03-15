export type LangId = "javascript" | "typescript" | "python" | "html" | "css";

export interface Language {
  id: LangId;
  label: string;
  ext: string;
}

export const LANGUAGES: Language[] = [
  { id: "javascript", label: "JavaScript", ext: "js" },
  { id: "typescript", label: "TypeScript", ext: "ts" },
  { id: "python",     label: "Python",     ext: "py" },
  { id: "html",       label: "HTML",       ext: "html" },
  { id: "css",        label: "CSS",        ext: "css" },
];

export const STARTER: Record<LangId, string> = {
  javascript: `// JavaScript
function greet(name) {
  return \`Hello, \${name}!\`;
}

const result = greet("World");
console.log(result);

// Array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled);
`,

  typescript: `// TypeScript
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
}

function createUser(name: string, email: string): User {
  return {
    id: Math.floor(Math.random() * 1000),
    name,
    email,
    role: "user",
  };
}

const user = createUser("Alice", "alice@example.com");
console.log(user);
`,

  python: `# Python
def greet(name: str) -> str:
    return f"Hello, {name}!"

result = greet("World")
print(result)

# List comprehension
numbers = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in numbers]
print(doubled)

# Dictionary
person = {"name": "Alice", "age": 30}
for key, value in person.items():
    print(f"{key}: {value}")
`,

  html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Page</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <nav>
      <a href="#" class="logo">Brand</a>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section class="hero">
      <h1>Welcome to My Site</h1>
      <p>Build something amazing today.</p>
      <button id="btn" onclick="handleClick()">Click me</button>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
`,

  css: `/* CSS */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --color-primary: #6366f1;
  --color-bg: #ffffff;
  --color-text: #111827;
  --radius: 8px;
}

body {
  font-family: system-ui, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 1rem;
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 700;
}

button {
  background: var(--color-primary);
  color: #fff;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: var(--radius);
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.85;
}
`,
};
