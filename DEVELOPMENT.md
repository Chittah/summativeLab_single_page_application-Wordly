# Wordly - Development Guide

## Local Development Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime, etc.)
- Git (optional, for version control)
- Python 3 or Node.js (optional, for local server)

### Quick Start

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd wordly
   ```

2. **Open index.html in browser**
   ```bash
   # Option 1: Direct open
   open index.html  # macOS
   start index.html # Windows
   xdg-open index.html # Linux
   
   # Option 2: Local server
   python -m http.server 8000  # Python 3
   python -m SimpleHTTPServer 8000 # Python 2
   npm http-server  # Node.js
   ```

3. **Start developing**
   - Make changes to HTML, CSS, or JavaScript
   - Refresh browser to see changes
   - Use DevTools (F12) to debug

## File Organization

```
wordly/
├── index.html              # Main application
├── styles.css              # All styling
├── script.js               # All JavaScript
├── PROJECT_PLAN.md         # Planning document
├── README.md               # User guide
├── TESTING.md              # Test cases
├── API_DOCUMENTATION.md    # API reference
├── CONTRIBUTING.md         # Contributing guide
├── DEVELOPMENT.md          # This file
└── .gitignore              # Git ignore rules
```

## Development Workflow

### 1. Making Changes

#### HTML Changes
- Modify `index.html`
- Add new sections with semantic elements
- Maintain accessibility attributes

#### CSS Changes
- Update `styles.css`
- Use existing CSS variables
- Maintain responsive design
- Test on mobile

#### JavaScript Changes
- Update `script.js`
- Follow existing code style
- Add JSDoc comments
- Test thoroughly

### 2. Testing Changes

#### In Browser DevTools

1. **Open DevTools**: Press F12
2. **Check Console**: Look for errors/warnings
3. **Use Debugger**: Set breakpoints as needed
4. **Check Network**: Monitor API calls
5. **Use Lighthouse**: Performance audit

#### Manual Testing

1. Test on different screen sizes
2. Test with keyboard navigation
3. Test form validation
4. Test error scenarios
5. Test accessibility with screen reader

### 3. Debugging

#### JavaScript Debugging
```javascript
// Use console for debugging
console.log('Variable value:', variable);
console.table(arrayData);
console.error('Error occurred:', error);

// Use debugger statement
function searchWord(word) {
  debugger;  // Pause execution here
  // ... code
}
```

#### CSS Debugging
```css
/* Temporarily add borders to see layout issues */
.search-input-group {
  border: 1px solid red;
}

/* Use DevTools Inspector to toggle styles */
/* Right-click element → Inspect → Edit CSS */
```

#### Network Debugging
1. Open DevTools Network tab
2. Search for a word
3. Click the API request
4. Check Response tab for data structure
5. Verify status is 200 for success

## Git Workflow

### Basic Git Commands

```bash
# Check status
git status

# Add changes
git add .
git add filename.js

# Commit changes
git commit -m "feat: add new feature"

# Push to remote
git push origin branch-name

# Pull latest changes
git pull origin main
```

### Branch Strategy

```bash
# Create feature branch
git checkout -b feature/search-history

# Make changes...
git add .
git commit -m "feat: add search history"

# Push to GitHub
git push origin feature/search-history

# Create Pull Request on GitHub
# After review and merge, delete branch
git checkout main
git pull origin main
git branch -d feature/search-history
```

## Performance Optimization

### JavaScript Optimization

#### 1. Caching DOM Queries
```javascript
// ❌ Bad: Query every time
function updateUI() {
  document.getElementById('title').textContent = 'Hello';
  document.getElementById('title').style.color = 'red';
}

// ✅ Good: Cache reference
const titleElement = document.getElementById('title');
function updateUI() {
  titleElement.textContent = 'Hello';
  titleElement.style.color = 'red';
}
```

#### 2. Event Delegation
```javascript
// ❌ Bad: Listener on each element
document.querySelectorAll('.synonym-tag').forEach(tag => {
  tag.addEventListener('click', handleSynonymClick);
});

// ✅ Good: Single listener with delegation
document.getElementById('synonymsList').addEventListener('click', (e) => {
  if (e.target.matches('.synonym-tag')) {
    handleSynonymClick(e.target);
  }
});
```

#### 3. Debouncing Frequent Events
```javascript
// ✅ Good: Debounce input events
const debouncedSearch = debounce(searchWord, 300);
searchInput.addEventListener('input', debouncedSearch);

function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}
```

### CSS Optimization

#### 1. Use CSS Variables
```css
/* ✅ Good: Centralized values */
:root {
  --primary-color: #6366f1;
  --spacing-md: 1rem;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing-md);
}
```

#### 2. Minimize Specificity
```css
/* ❌ Bad: High specificity */
div.container div.section div.content p.text { }

/* ✅ Good: Simple selectors */
.content-text { }
```

#### 3. Use Efficient Selectors
```css
/* ❌ Bad: Complex selectors */
body > div > .container > .section > p { }

/* ✅ Good: Direct class */
.section-text { }
```

## Refactoring Guide

### Identifying Refactoring Opportunities

1. **Duplicate Code**: Extract to function
2. **Long Functions**: Split into smaller functions
3. **Complex Logic**: Simplify or add comments
4. **Poor Names**: Rename for clarity
5. **Magic Numbers**: Use named constants

### Example Refactoring

**Before:**
```javascript
// Long, complex function
function handleSearch(event) {
  event.preventDefault();
  const word = document.getElementById('searchInput').value.trim();
  
  if (!word) {
    document.getElementById('errorSection').hidden = false;
    document.getElementById('errorText').textContent = 'Enter a word';
    return;
  }
  
  document.getElementById('loadingIndicator').hidden = false;
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(r => r.json())
    .then(d => {
      // ... lots of processing
    })
    .catch(e => {
      // ... error handling
    });
}
```

**After:**
```javascript
// Smaller, focused functions
function handleSearch(event) {
  event.preventDefault();
  const word = getSearchInput();
  
  if (!validateInput(word)) return;
  searchWord(word);
}

function getSearchInput() {
  return elements.searchInput.value.trim();
}

function validateInput(word) {
  if (!word) {
    showError('Please enter a word');
    return false;
  }
  return true;
}

async function searchWord(word) {
  try {
    showLoading(true);
    const data = await fetchWordData(word);
    displayResults(parseAPIResponse(data));
  } catch (error) {
    showError(error.message);
  } finally {
    showLoading(false);
  }
}
```

## Testing During Development

### Manual Test Checklist

Before committing changes:

- [ ] Search works for common words
- [ ] Error handling works
- [ ] No console errors
- [ ] No console warnings
- [ ] Responsive on mobile (375px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1920px)
- [ ] Audio playback works
- [ ] Synonym search works
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Page loads quickly
- [ ] Animations are smooth

### Browser Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Common Development Tasks

### Adding a New Feature

1. Create feature branch
2. Write HTML markup
3. Style with CSS
4. Implement JavaScript
5. Test thoroughly
6. Update documentation
7. Submit pull request

### Fixing a Bug

1. Create bugfix branch
2. Reproduce the issue
3. Locate root cause
4. Implement fix
5. Test the fix
6. Verify no regressions
7. Submit pull request

### Improving Performance

1. Profile with DevTools
2. Identify bottlenecks
3. Implement optimization
4. Measure improvement
5. Document change
6. Submit pull request

## Code Quality Tools

### Browser DevTools Features

1. **Console**
   - Execute JavaScript
   - View errors/logs
   - Debug expressions

2. **Inspector**
   - View HTML structure
   - Edit CSS
   - Check computed styles

3. **Debugger**
   - Set breakpoints
   - Step through code
   - Inspect variables

4. **Network**
   - Monitor HTTP requests
   - View response data
   - Check timing

5. **Lighthouse**
   - Performance audit
   - Accessibility check
   - Best practices

### External Tools

```bash
# HTML Validation
# https://validator.w3.org/

# CSS Validation
# https://jigsaw.w3.org/css-validator/

# JavaScript Linting
# Use editor extensions

# Accessibility Testing
# https://www.wave.webaim.org/

# Color Contrast
# https://webaim.org/resources/contrastchecker/
```

## Documentation Updates

### When to Update Documentation

- Add new features
- Change API integration
- Change file structure
- Add new dependencies
- Modify setup process

### Documentation Files

- **README.md**: User guide
- **PROJECT_PLAN.md**: Planning details
- **API_DOCUMENTATION.md**: API reference
- **TESTING.md**: Test cases
- **CONTRIBUTING.md**: Contributing guide
- **DEVELOPMENT.md**: This file

## Deployment Preparation

### Before Deploying

1. **Code Review**
   - All changes reviewed
   - No outstanding issues
   - Follows style guide

2. **Testing**
   - All tests passing
   - Manual testing complete
   - Performance acceptable

3. **Documentation**
   - README updated
   - CHANGELOG created
   - Comments added

4. **Build Check**
   - No console errors
   - No unused code
   - Minified if needed

## Troubleshooting Development Issues

### Issue: Changes not reflecting in browser

**Solution:**
1. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear cache in DevTools
3. Close and reopen browser

### Issue: API calls failing

**Solution:**
1. Check network in DevTools
2. Verify internet connection
3. Check API endpoint URL
4. Verify API is online

### Issue: Layout breaking

**Solution:**
1. Check CSS for conflicts
2. Use DevTools Inspector
3. Verify CSS variables
4. Check for typos

### Issue: JavaScript errors

**Solution:**
1. Check console for error messages
2. Use debugger to step through code
3. Verify variable names and types
4. Check for async/await issues

## Resources

### Documentation
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3C Specifications](https://www.w3.org/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### Tools
- [VS Code](https://code.visualstudio.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Firefox Developer Edition](https://www.mozilla.org/en-US/firefox/developer/)

### Learning
- [JavaScript.info](https://javascript.info/)
- [CSS Tricks](https://css-tricks.com/)
- [Web.dev](https://web.dev/)

---

**Happy Developing!**

For questions or issues, please refer to CONTRIBUTING.md or create a GitHub issue.

**Last Updated:** January 17, 2026
