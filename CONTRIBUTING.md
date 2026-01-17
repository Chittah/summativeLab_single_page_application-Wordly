# Wordly - Contributing Guidelines

## Welcome to Wordly!

Thank you for your interest in contributing to the Wordly dictionary application. This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
1. Clear, descriptive title
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Screenshots if applicable
6. Browser and OS information

**Example:**
```
Title: Audio button disabled for words with audio

Steps:
1. Search "hello"
2. Check audio button

Expected: Audio button enabled and playable
Actual: Audio button appears disabled
Browser: Chrome 120 on Windows 11
```

### Suggesting Features

Feature suggestions should include:
1. Clear description of the feature
2. Use case and benefits
3. Possible implementation approach
4. Examples from similar apps (if applicable)

**Example:**
```
Feature: Search history

Description: Remember recent searches in local storage
Benefits: Faster repeated searches, better UX
Implementation: Use localStorage API
Example: Similar to Google Search suggestions
```

### Code Contributions

#### Getting Started

1. **Fork the repository**
   ```bash
   # On GitHub, click "Fork"
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/wordly.git
   cd wordly
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make your changes**
   - Follow coding standards
   - Write clear, documented code
   - Test thoroughly

5. **Commit your changes**
   ```bash
   git commit -m "feat: add search history feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Clear description of changes
   - Link to related issues
   - Mention any breaking changes

## Coding Standards

### JavaScript

```javascript
// ✅ Good: Clear, descriptive names
function searchWord(word) {
  // Implementation
}

// ❌ Bad: Unclear abbreviations
function sw(w) {
  // Implementation
}
```

### Function Documentation

```javascript
/**
 * Fetch word data from the Free Dictionary API
 * @param {string} word - The word to search for
 * @returns {Promise<Object>} - Word data object
 * @throws {Error} - If word not found or network error
 */
async function fetchWordData(word) {
  // Implementation
}
```

### Comments

```javascript
// ✅ Good: Explain why, not what
// Preload audio to reduce latency on first play
function preloadAudio(audioUrl) {
  // Implementation
}

// ❌ Bad: Obvious from code
// Set audio URL
audioUrl = data.audio;
```

### CSS

```css
/* ✅ Good: Organized with comments */
/* ===== HEADER ===== */
.header {
  background: linear-gradient(...);
}

/* ❌ Bad: Random organization */
.header { ... }
.footer { ... }
.button { ... }
```

### Variable Naming

```javascript
// ✅ Good: Clear, specific
const searchButton = document.getElementById('searchButton');
const isLoading = true;

// ❌ Bad: Unclear, too generic
const btn = document.getElementById('btn');
const flag = true;
```

## Pull Request Process

### Before Submitting

1. **Test your changes**
   - Run through test cases
   - Check for console errors
   - Verify on mobile

2. **Update documentation**
   - Update README if needed
   - Add comments to complex code
   - Update API docs if changed

3. **Check code quality**
   - No console errors/warnings
   - Consistent formatting
   - No commented-out code

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Performance improvement

## Testing
Describe tests performed:
- [ ] Search functionality
- [ ] Data display
- [ ] Error handling
- [ ] Mobile responsiveness

## Checklist
- [ ] Code follows style guide
- [ ] No console errors
- [ ] Changes documented
- [ ] Tested on multiple browsers
- [ ] Tested on mobile

## Related Issues
Closes #123
```

## Development Workflow

### Local Development

1. **Install Python HTTP Server** (optional for testing)
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

2. **Open in browser**
   ```
   http://localhost:8000
   ```

3. **Test changes**
   - Use DevTools for debugging
   - Check console for errors
   - Test keyboard navigation
   - Test with screen reader

### Branch Naming Conventions

```
feature/feature-name        # New feature
bugfix/bug-description      # Bug fix
docs/documentation-topic    # Documentation
perf/performance-improvement # Performance
refactor/component-name     # Code refactor
test/test-name             # Tests
```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting (no code change)
- `refactor`: Code reorganization
- `perf`: Performance improvement
- `test`: Test additions/changes
- `chore`: Build, dependencies, etc.

**Examples:**
```
feat(search): add search history feature
fix(audio): prevent playback errors on missing audio
docs(api): update API integration guide
perf(dom): optimize element selectors
```

## File Structure Guidelines

### New Features

```
feature-name/
├── feature-name.js         # Feature logic
├── feature-name.css        # Feature styles
├── feature-name.html       # Feature markup (if separate)
└── feature-name.test.js    # Feature tests
```

### New Documentation

```
docs/
├── FEATURE_NAME.md         # Feature documentation
├── SETUP.md               # Setup instructions
└── TROUBLESHOOTING.md     # Common issues
```

## Code Review Process

### What Reviewers Look For

1. **Functionality**
   - Does it work as intended?
   - Are edge cases handled?
   - Are error messages clear?

2. **Code Quality**
   - Is code readable?
   - Are functions well-documented?
   - Is there unnecessary code?

3. **Performance**
   - Any performance impacts?
   - Unnecessary API calls?
   - Memory leaks?

4. **Accessibility**
   - ARIA labels present?
   - Keyboard navigation works?
   - Sufficient color contrast?

5. **Testing**
   - Are edge cases tested?
   - Does it work on mobile?
   - Browser compatibility checked?

### Addressing Feedback

1. **Read feedback carefully**
   - Ask questions if unclear
   - Request clarification if needed

2. **Make requested changes**
   - Update code as suggested
   - Add comments explaining changes

3. **Respond to feedback**
   - Thank reviewers
   - Explain any decisions
   - Mark conversations as resolved

## Style Guide

### HTML

```html
<!-- ✅ Good: Semantic, accessible -->
<button aria-label="Search for word">
  <span>Search</span>
</button>

<!-- ❌ Bad: Non-semantic, unclear -->
<div onclick="search()">Search</div>
```

### CSS

```css
/* ✅ Good: Descriptive classes */
.search-button { }
.results-section { }

/* ❌ Bad: Overly generic or abbreviated */
.btn { }
.rs { }
```

### JavaScript

```javascript
// ✅ Good: Clear, functional approach
const allSynonyms = new Set();
meanings.forEach(meaning => {
  if (meaning.synonyms) {
    meaning.synonyms.forEach(syn => allSynonyms.add(syn));
  }
});

// ❌ Bad: Unclear, inefficient
let syns = [];
for (let i = 0; i < meanings.length; i++) {
  for (let j = 0; j < meanings[i].synonyms.length; j++) {
    if (!syns.includes(meanings[i].synonyms[j])) {
      syns.push(meanings[i].synonyms[j]);
    }
  }
}
```

## Documentation Guidelines

### README Updates

Update README if you:
- Add new features
- Change setup process
- Add new dependencies
- Change file structure

### Code Comments

Add comments for:
- Complex logic
- Non-obvious implementations
- Important business logic
- Workarounds or hacks

Don't comment:
- Obvious code
- Every line
- Commented-out code (delete it)

### Commit Messages

Write descriptive commit messages:

```
Good:
feat(search): add real-time search suggestions

Bad:
update code
fix stuff
changes
```

## Testing Requirements

### Before Submitting PR

1. **Functional Testing**
   - [ ] Search works for valid words
   - [ ] Error handling works
   - [ ] All data displays correctly

2. **UI Testing**
   - [ ] Responsive on mobile (375px, 768px, 1920px)
   - [ ] All buttons clickable
   - [ ] Animations smooth

3. **Accessibility Testing**
   - [ ] Keyboard navigation works
   - [ ] Tab order logical
   - [ ] Screen reader compatible

4. **Browser Testing**
   - [ ] Chrome/Chromium
   - [ ] Firefox
   - [ ] Safari
   - [ ] Mobile browsers

5. **Console Check**
   - [ ] No JavaScript errors
   - [ ] No console warnings
   - [ ] DevTools clean

## Performance Guidelines

### JavaScript
- Keep functions under 50 lines
- Cache DOM queries
- Use debounce for frequent events
- Avoid blocking operations

### CSS
- Use CSS variables for theming
- Keep specificity low
- Use efficient selectors
- Minimize repaints/reflows

### General
- Lazy load resources
- Optimize images
- Minimize bundle size
- Profile with DevTools

## Security Considerations

### Input Validation
```javascript
// ✅ Good: Validate and escape
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```

### XSS Prevention
- Always escape user input
- Use textContent instead of innerHTML
- Validate API responses
- Use CSP headers

### API Security
- Don't expose sensitive keys
- Use HTTPS only
- Validate responses
- Handle errors securely

## Questions?

- Check existing issues
- Read the documentation
- Ask in discussions
- Create a new issue for help

## Attribution

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- GitHub contributors page

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to Wordly!**

Your improvements help make this application better for everyone.

**Last Updated:** January 17, 2026
