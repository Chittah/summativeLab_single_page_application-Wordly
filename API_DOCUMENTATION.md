# Wordly - API Documentation

## Free Dictionary API Integration

This document details the API integration for the Wordly application.

## API Overview

**Service:** Free Dictionary API  
**Base URL:** `https://api.dictionaryapi.dev/api/v2/entries/en`  
**Version:** v2  
**Authentication:** Not required  
**Cost:** Free (no rate limiting enforced)  
**Official Documentation:** https://dictionaryapi.dev

## Endpoint

### Get Word Definition
```
GET /api/v2/entries/en/{word}
```

#### Parameters
- `word` (string, required) - The word to look up
  - Case-insensitive
  - URL encoded (spaces encoded as %20)
  - Supports hyphens and apostrophes

#### Response
- **Status 200**: Word found - Returns array with word object(s)
- **Status 404**: Word not found - Returns error object

## Request Examples

### Basic Search
```javascript
fetch('https://api.dictionaryapi.dev/api/v2/entries/en/hello')
  .then(response => response.json())
  .then(data => console.log(data))
```

### Search with Spaces
```javascript
const word = 'hello world';
const encodedWord = encodeURIComponent(word);
fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodedWord}`)
```

## Response Structure

### Successful Response (200)
```json
[
  {
    "word": "hello",
    "phonetic": "/həˈloʊ/",
    "phonetics": [
      {
        "text": "/həˈloʊ/",
        "audio": "https://lex-audio.userevernote.com/...",
        "sourceUrl": "https://en.wiktionary.org/wiki/hello"
      }
    ],
    "meanings": [
      {
        "partOfSpeech": "exclamation",
        "definitions": [
          {
            "definition": "Used as a friendly greeting or to begin a conversation.",
            "example": "hello there!",
            "synonyms": []
          }
        ],
        "synonyms": ["hi"],
        "antonyms": []
      },
      {
        "partOfSpeech": "noun",
        "definitions": [
          {
            "definition": "An expression of goodwill on meeting.",
            "synonyms": ["greeting"],
            "antonyms": []
          }
        ],
        "synonyms": ["greeting"],
        "antonyms": []
      }
    ],
    "license": {
      "name": "CC BY-SA 3.0",
      "url": "https://creativecommons.org/licenses/by-sa/3.0"
    },
    "sourceUrls": [
      "https://en.wiktionary.org/wiki/hello"
    ]
  }
]
```

### Error Response (404)
```json
{
  "title": "No Definitions Found",
  "message": "Sorry pal, we couldn't find definitions for the word you were looking for.",
  "resolution": "You can try the search again at later time or head to the web instead."
}
```

## Response Field Descriptions

### Top Level
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| word | string | Yes | The word itself |
| phonetic | string | No | Phonetic spelling of the word |
| phonetics | array | No | Array of phonetic information |
| meanings | array | Yes | Array of meanings (definitions) |
| license | object | No | License information |
| sourceUrls | array | No | Source URLs for the word |

### Phonetics Array
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| text | string | No | Phonetic text representation |
| audio | string | No | URL to audio pronunciation file |
| sourceUrl | string | No | Source of the phonetic data |

### Meanings Array
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| partOfSpeech | string | No | Part of speech (noun, verb, adj, etc.) |
| definitions | array | Yes | Array of definitions |
| synonyms | array | No | List of synonyms |
| antonyms | array | No | List of antonyms |

### Definitions Array
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| definition | string | Yes | The definition text |
| example | string | No | Example usage sentence |
| synonyms | array | No | Synonyms for this specific meaning |
| antonyms | array | No | Antonyms for this specific meaning |

## Application Data Model

The JavaScript application transforms the API response into this structure:

```javascript
{
  word: String,              // The searched word
  phonetic: String,          // Phonetic spelling (e.g., "/həˈloʊ/")
  audio: String,             // URL of audio pronunciation
  definitions: [
    {
      part: String,          // Part of speech (noun, verb, adj, etc.)
      meaning: String,       // Definition text
      example: String,       // Example usage (null if not available)
      synonyms: [String]     // List of synonyms for this definition
    }
  ],
  allSynonyms: [String],     // All unique synonyms across all definitions
  sourceUrl: String          // Primary source URL
}
```

## Error Handling

### HTTP Status Codes

| Code | Meaning | Handling |
|------|---------|----------|
| 200 | Success | Parse and display results |
| 404 | Not Found | Show "word not found" message |
| 5xx | Server Error | Show "network error" message |
| Network Error | Connection failed | Show "check connection" message |

### Application Error Messages

```javascript
const ERROR_MESSAGES = {
  NOT_FOUND: 'The word you searched for could not be found in our dictionary.',
  EMPTY_INPUT: 'Please enter a word to search.',
  NETWORK_ERROR: 'There was a network error. Please check your connection and try again.',
  INVALID_RESPONSE: 'Received an invalid response from the server. Please try again.',
}
```

## Handling Missing Data

### Missing Phonetic
```javascript
const phonetic = apiData.phonetic || 'Pronunciation not available';
```

### Missing Audio
```javascript
// Audio button disabled if no audio available
if (wordData.audio) {
  elements.audioButton.disabled = false;
} else {
  elements.audioButton.disabled = true;
}
```

### Missing Synonyms
```javascript
if (wordData.allSynonyms && wordData.allSynonyms.length > 0) {
  displaySynonyms(wordData.allSynonyms);
} else {
  elements.synonymsSection.hidden = true;
}
```

### Missing Examples
```javascript
if (def.example) {
  html += `<div class="definition-example">"${def.example}"</div>`;
}
```

## Parsing Logic

### Getting First Audio

```javascript
// Iterate through phonetics array to find first available audio
let audio = null;
if (apiData.phonetics && apiData.phonetics.length > 0) {
  for (let phonetic_item of apiData.phonetics) {
    if (phonetic_item.audio) {
      audio = phonetic_item.audio;
      break;  // Use first available
    }
  }
}
```

### Grouping Definitions by Part of Speech

```javascript
const groupedByPart = {};
definitions.forEach(def => {
  if (!groupedByPart[def.part]) {
    groupedByPart[def.part] = [];
  }
  groupedByPart[def.part].push(def);
});
```

### Collecting Unique Synonyms

```javascript
const allSynonyms = new Set();
meanings.forEach(meaning => {
  if (meaning.synonyms && Array.isArray(meaning.synonyms)) {
    meaning.synonyms.forEach(syn => allSynonyms.add(syn));
  }
});
const uniqueSynonyms = Array.from(allSynonyms);
```

## Example API Interactions

### Search for "Programming"

**Request:**
```javascript
fetch('https://api.dictionaryapi.dev/api/v2/entries/en/programming')
```

**Response Summary:**
- Word: "programming"
- Phonetic: "/ˈpɹoʊɡɹæmɪŋ/"
- Meanings:
  - Noun: "The action or process of writing computer programs"
  - Noun: "The action of scheduling or planning"
- Synonyms: ["coding", "scheduling", "planning"]
- Audio: Available

### Search for "Serendipity"

**Request:**
```javascript
fetch('https://api.dictionaryapi.dev/api/v2/entries/en/serendipity')
```

**Response Summary:**
- Word: "serendipity"
- Phonetic: "/ˌserənˈdɪpɪti/"
- Meanings:
  - Noun: "The occurrence of events by chance in a happy or beneficial way"
- Synonyms: ["luck", "fortune", "chance"]
- Audio: Available

### Search for Non-existent Word "xyz123"

**Request:**
```javascript
fetch('https://api.dictionaryapi.dev/api/v2/entries/en/xyz123')
```

**Response:**
```json
{
  "title": "No Definitions Found",
  "message": "Sorry pal, we couldn't find definitions for the word you were looking for."
}
```

## CORS Considerations

The Free Dictionary API supports CORS (Cross-Origin Resource Sharing):
- ✅ Requests from browsers are allowed
- ✅ No API key required
- ✅ No special headers needed
- ✅ Fetch API works directly

## Rate Limiting

The Free Dictionary API does not enforce rate limiting, making it suitable for:
- High-frequency searches
- Development and testing
- Educational projects
- Production applications

## Performance Tips

### Caching Strategy
```javascript
// Cache search results to avoid duplicate API calls
const cache = {};

async function searchWord(word) {
  if (cache[word]) {
    return cache[word];  // Use cached result
  }
  const data = await fetchWordData(word);
  cache[word] = data;
  return data;
}
```

### Preloading Audio
```javascript
function preloadAudio(audioUrl) {
  if (!audioUrl) return;
  const audio = new Audio();
  audio.preload = 'auto';
  audio.src = audioUrl;
}
```

### Debouncing Search Input
```javascript
const debouncedSearch = debounce(searchWord, 300);
```

## Security Considerations

### XSS Prevention
```javascript
// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```

### Input Validation
```javascript
if (!isValidWord(word)) {
  showError('Invalid word format');
  return;
}
```

## Testing API Endpoints

### Using Browser Console
```javascript
fetch('https://api.dictionaryapi.dev/api/v2/entries/en/hello')
  .then(r => r.json())
  .then(d => console.log(d))
```

### Using cURL
```bash
curl https://api.dictionaryapi.dev/api/v2/entries/en/hello
```

### Using Postman
1. Method: GET
2. URL: https://api.dictionaryapi.dev/api/v2/entries/en/hello
3. Headers: None required
4. Send

## Troubleshooting

### CORS Error
- Not an issue with Free Dictionary API
- Verify URL is correct
- Check network tab in DevTools

### Empty Audio URL
- Some words don't have audio recordings
- Display graceful fallback message
- Disable audio button

### API Timeout
- Usually no issue with Free Dictionary API
- Add timeout handling in fetch:
```javascript
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5000);
fetch(url, { signal: controller.signal })
```

### Invalid Response Format
- Check if word exists
- Verify API endpoint is correct
- Check browser console for errors

## API Changelog

### Version 2 (Current)
- Improved response structure
- Better error handling
- More complete word data
- Additional synonyms/antonyms

## References

- Official API: https://dictionaryapi.dev
- GitHub Repository: https://github.com/meetDeveloper/Dictionary-API
- MDN Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

---

**Last Updated:** January 17, 2026
