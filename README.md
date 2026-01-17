# Wordly - README & Setup Guide

## Quick Start

1. **Open the Application:**
   - Simply open `index.html` in a modern web browser
   - No build process or dependencies required
   - Works offline after the page loads (initial API calls require internet)

2. **Basic Usage:**
   - Type a word in the search bar
   - Press Enter or click the Search button
   - View definitions, pronunciations, synonyms, and more

## Features

### ✨ Core Features Implemented

- **🔍 Word Search** - Intuitive search functionality with real-time input handling
- **📚 Definitions** - Multiple definitions grouped by part of speech
- **🔊 Pronunciation** - Audio playback for word pronunciation (when available)
- **📖 Phonetics** - Phonetic spelling display
- **🎯 Synonyms** - Related words and synonyms with clickable search
- **💬 Examples** - Usage examples for each definition
- **🔗 Source Links** - References to original sources
- **⚠️ Error Handling** - Graceful handling of edge cases and errors

### 🎨 Design Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Modern UI** - Clean, professional interface with smooth animations
- **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- **Dark Mode Ready** - CSS variables support for easy theme switching
- **High Performance** - Optimized for fast load times and smooth interactions

## Technology Stack

- **HTML5** - Semantic structure with accessibility features
- **CSS3** - Modern styling with CSS variables, Flexbox, Grid, and animations
- **Vanilla JavaScript (ES6+)** - Pure JavaScript with no external dependencies
- **Fetch API** - Asynchronous data fetching
- **Free Dictionary API** - Word data source (https://dictionaryapi.dev)

## File Structure

```
Wordly/
├── index.html              # Main HTML file with semantic structure
├── styles.css              # Complete styling with responsive design
├── script.js               # Application logic and API integration
├── PROJECT_PLAN.md         # Comprehensive project planning document
├── README.md              # This file
├── TESTING.md             # Testing guide and test cases
├── API_DOCUMENTATION.md   # API integration details
└── CONTRIBUTING.md        # Contribution guidelines
```

## API Integration

### Endpoint Used
```
GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}
```

### Data Handled
- Word definitions
- Pronunciation and phonetics
- Audio files (when available)
- Synonyms and antonyms
- Usage examples
- Part of speech classification

### Error Handling
- Non-existent words
- Network failures
- Missing data fields
- Invalid API responses

## Key Functions

### Main Search Function
```javascript
async function searchWord(word)
```
Handles the complete word search flow including API calls and DOM updates.

### API Integration
```javascript
async function fetchWordData(word)
```
Fetches word data from the Free Dictionary API with error handling.

### Data Parsing
```javascript
function parseAPIResponse(apiData)
```
Transforms raw API response into application data structure.

### Display Functions
```javascript
function displayResults(wordData)
function displayMeanings(definitions)
function displaySynonyms(synonyms)
function displaySource(sourceUrl)
```
Update DOM with fetched word data.

### UI State Management
```javascript
function showLoading(isLoading)
function showError(message)
function showResults()
```
Manage visibility and state of different UI sections.

## Event Handling

| Event | Handler | Purpose |
|-------|---------|---------|
| Form Submit | `handleSearch()` | Initiates word search |
| Audio Button Click | `handleAudioPlay()` | Plays pronunciation |
| Synonym Click | Event Listener | Searches for synonym |
| Input Focus | Auto-clear error | Improves UX |

## Error Scenarios Handled

1. **Empty Search**
   - User prompted to enter a word
   - Form validation prevents API calls

2. **Word Not Found (404)**
   - User-friendly error message
   - Suggestion to try another word

3. **Network Error**
   - Connection failure handling
   - Retry capability

4. **Missing Data**
   - Graceful fallbacks for missing fields
   - "Not available" messages instead of crashes

5. **Invalid Audio**
   - Disabled audio button if no audio available
   - Clear visual feedback

## Accessibility Features

### ARIA Attributes
- `aria-label` on form controls
- `aria-live` for dynamic content updates
- `aria-atomic` for complete announcements

### Keyboard Navigation
- Full keyboard support
- Tab order maintained
- Focus visible styling
- Form submission with Enter key

### Screen Reader Support
- Semantic HTML elements
- Descriptive labels for buttons
- Dynamic content announcements
- Skip links ready for implementation

### Visual Accessibility
- High contrast colors
- Readable font sizes
- Focus indicators
- Color-blind friendly palette

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome/Edge | ✅ Full | ES6 support |
| Firefox | ✅ Full | ES6 support |
| Safari | ✅ Full | ES6 support |
| IE 11 | ⚠️ Partial | Requires polyfills |

## Performance Optimization

- **Lazy Loading** - Audio preloaded on demand
- **Event Debouncing** - Search input optimized
- **DOM Caching** - Elements stored in memory
- **CSS Animations** - GPU-accelerated transforms
- **Efficient Selectors** - Optimized CSS and JavaScript queries

## Testing

Comprehensive test cases are available in [TESTING.md](TESTING.md)

### Quick Test
1. Search for "hello" - Should show definitions and audio
2. Search for "programming" - Multiple definitions expected
3. Search for "xyz123" - Should show "word not found" error
4. Leave input empty and submit - Should show validation error

## Version Control

### Git Setup
```bash
git init
git add .
git commit -m "Initial commit: Wordly application"
```

### Branch Strategy
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

### Commit Message Format
```
<type>: <subject>

<body>

<footer>
```

Types: feat, fix, docs, style, refactor, perf, test, chore

## Future Enhancements

### Planned Features
- [ ] Search history with local storage
- [ ] Dark/Light theme toggle
- [ ] Favorite words bookmarking
- [ ] Word of the day feature
- [ ] Multiple language support
- [ ] Offline mode with cached data
- [ ] PWA capabilities
- [ ] Word statistics and analytics

### Performance Improvements
- [ ] Service Workers for offline support
- [ ] IndexedDB for local caching
- [ ] Code splitting and lazy loading
- [ ] Image optimization

### User Experience
- [ ] Advanced search filters
- [ ] Voice input for searches
- [ ] Customizable UI themes
- [ ] Export definitions feature

## Troubleshooting

### Audio Not Playing
- Check browser audio permissions
- Verify internet connection for audio downloads
- Try a different word with audio availability

### API Not Responding
- Check internet connectivity
- Verify Free Dictionary API is online
- Check browser console for CORS errors

### Results Not Displaying
- Clear browser cache
- Open browser developer tools (F12)
- Check console for JavaScript errors

### Mobile Issues
- Ensure viewport meta tag is present
- Test on actual mobile device
- Check for touch event handling

## Support & Resources

### Documentation
- [API Documentation](API_DOCUMENTATION.md)
- [Testing Guide](TESTING.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Project Plan](PROJECT_PLAN.md)

### External Resources
- [Free Dictionary API](https://dictionaryapi.dev)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [W3C - ARIA Guidelines](https://www.w3.org/WAI/ARIA/)
- [WCAG 2.1 Standards](https://www.w3.org/WAI/WCAG21/quickref/)

### Contact & Feedback
For bug reports, feature requests, or questions:
- Review existing issues
- Test with latest browser versions
- Provide clear reproduction steps

## License

This project is created for educational purposes as part of the Moringa School curriculum.

## Credits

- **Dictionary Data**: Free Dictionary API (https://dictionaryapi.dev)
- **Icons**: Unicode/Emoji
- **Fonts**: System fonts stack
- **Inspiration**: Modern web applications and best practices

---

**Last Updated:** January 17, 2026  
**Version:** 1.0.0  
**Status:** Complete - Ready for Assessment
