const { execSync } = require('child_process');
const fs = require('fs');

execSync('npx playwright test --list --reporter=json', {
  env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: 'list.json' },
});
const report = JSON.parse(fs.readFileSync('list.json', 'utf8'));
fs.unlinkSync('list.json');

const rows = [];
function walk(suite) {
  for (const s of suite.specs || []) {
    if (s.file.includes('setup')) continue;
    const id = 'TC-' + String(rows.length + 1).padStart(2, '0');
    const area = s.file.includes('signup') ? 'Sign Up'
      : s.file.includes('errors') ? 'Error Handling'
      : s.file.includes('areas') ? 'Collection Areas'
      : 'Login';
      const low = /mobile|tablet|desktop|title|brand|explains|heading|destination|Full Name|Email Address|Confirm Password field/i;
      const high = /log in|submit|without|unknown|masked|server error|logout|continue|sign-in form|valid login/i;
      const priority = low.test(s.title) ? 'Low' : high.test(s.title) ? 'High' : 'Medium';
    rows.push(`| ${id} | ${s.title} | ${area} | ${priority} | tests/${s.file} |`);
  }
  (suite.suites || []).forEach(walk);
}
report.suites.forEach(walk);

fs.writeFileSync('README.md', `# EcoRoute Playwright Tests

Automated end-to-end tests for https://ecorouteai.com using Playwright and TypeScript.

## Setup
1. \`npm install\`
2. \`npx playwright install chromium\`
3. Create a \`.env\` file with \`TEST_USERNAME\` and \`TEST_PASSWORD\`
4. \`npx playwright test\`

## Test Case Matrix
| ID | Title | Module | Priority | Spec File |
|---|---|---|---|---|
${rows.join('\n')}
`);
console.log(rows.length + ' test cases written to README.md');