// ==========================================
// WORDLY - Dictionary Application JavaScript
// ==========================================

/**
 * Wordly Application
 * A single-page dictionary application that fetches word data from the Free Dictionary API
 * and displays definitions, pronunciations, synonyms, and audio playback.
 */

// ===== CONSTANTS =====
const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';
const ERROR_MESSAGES = {
    NOT_FOUND: 'The word you searched for could not be found in our dictionary.',
    EMPTY_INPUT: 'Please enter a word to search.',
    NETWORK_ERROR: 'There was a network error. Please check your connection and try again.',
    INVALID_RESPONSE: 'Received an invalid response from the server. Please try again.',
};

// ===== DOM ELEMENTS =====
const elements = {
    searchForm: document.getElementById('searchForm'),
    searchInput: document.getElementById('searchInput'),
    loadingIndicator: document.getElementById('loadingIndicator'),
    errorSection: document.getElementById('errorSection'),
    errorText: document.getElementById('errorText'),
    resultsSection: document.getElementById('resultsSection'),
    emptyState: document.getElementById('emptyState'),
    wordTitle: document.getElementById('wordTitle'),
    wordPhonetic: document.getElementById('wordPhonetic'),
    audioButton: document.getElementById('audioButton'),
    audioPlayer: document.getElementById('audioPlayer'),
    meaningsContainer: document.getElementById('meaningsContainer'),
    synonymsSection: document.getElementById('synonymsSection'),
    synonymsList: document.getElementById('synonymsList'),
    sourceSection: document.getElementById('sourceSection'),
    sourceLink: document.getElementById('sourceLink'),
};

// ===== APPLICATION STATE =====
let currentWord = null;
let currentAudioUrl = null;

// ===== INITIALIZATION =====
/**
 * Initialize the application
 * Sets up event listeners and prepares the DOM
 */
function init() {
    elements.searchForm.addEventListener('submit', handleSearch);
    elements.audioButton.addEventListener('click', handleAudioPlay);
    elements.searchInput.addEventListener('keyup', () => {
        // Clear error/suggestions when user starts typing
        if (elements.searchInput.value.trim()) {
            hideError();
        }
    });
}

// ===== EVENT HANDLERS =====
/**
 * Handle form submission for word search
 * @param {Event} event - The form submission event
 */
function handleSearch(event) {
    event.preventDefault();
    
    const searchQuery = elements.searchInput.value.trim();
    
    // Validate input
    if (!searchQuery) {
        showError(ERROR_MESSAGES.EMPTY_INPUT);
        return;
    }
    
    // Search for the word
    searchWord(searchQuery);
}

/**
 * Handle audio playback
 * Plays the pronunciation audio for the current word
 */
function handleAudioPlay() {
    if (!currentAudioUrl) {
        showError('No audio available for this word.');
        return;
    }
    
    // Reset and play audio
    elements.audioPlayer.src = currentAudioUrl;
    elements.audioPlayer.play().catch(error => {
        console.error('Audio playback error:', error);
        showError('Unable to play audio. Please try again.');
    });
    
    // Visual feedback
    elements.audioButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        elements.audioButton.style.transform = '';
    }, 200);
}

// ===== API FUNCTIONS =====
/**
 * Fetch word data from the Free Dictionary API
 * @param {string} word - The word to search for
 * @returns {Promise<Object|null>} - The parsed word data or null if not found
 */
async function fetchWordData(word) {
    try {
        showLoading(true);
        
        const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(word)}`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(ERROR_MESSAGES.NOT_FOUND);
            }
            throw new Error(ERROR_MESSAGES.INVALID_RESPONSE);
        }
        
        const data = await response.json();
        return data[0]; // API returns an array; we want the first (and usually only) entry
        
    } catch (error) {
        if (error.message === ERROR_MESSAGES.NOT_FOUND) {
            throw error;
        }
        console.error('Fetch error:', error);
        throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
}

/**
 * Parse API response and create application data structure
 * @param {Object} apiData - Raw data from the Dictionary API
 * @returns {Object} - Structured data for the application
 */
function parseAPIResponse(apiData) {
    if (!apiData || !apiData.word) {
        throw new Error(ERROR_MESSAGES.INVALID_RESPONSE);
    }
    
    // Extract word information
    const word = apiData.word;
    const phonetic = apiData.phonetic || '';
    
    // Get first audio from phonetics array
    let audio = null;
    if (apiData.phonetics && apiData.phonetics.length > 0) {
        for (let phonetic_item of apiData.phonetics) {
            if (phonetic_item.audio) {
                audio = phonetic_item.audio;
                break;
            }
        }
    }
    
    // Parse meanings and definitions
    const definitions = [];
    const allSynonyms = new Set();
    
    if (apiData.meanings && Array.isArray(apiData.meanings)) {
        apiData.meanings.forEach(meaning => {
            const partOfSpeech = meaning.partOfSpeech || 'unknown';
            
            // Add synonyms
            if (meaning.synonyms && Array.isArray(meaning.synonyms)) {
                meaning.synonyms.forEach(syn => allSynonyms.add(syn));
            }
            
            // Add definitions
            if (meaning.definitions && Array.isArray(meaning.definitions)) {
                meaning.definitions.forEach(def => {
                    definitions.push({
                        part: partOfSpeech,
                        meaning: def.definition || '',
                        example: def.example || null,
                        synonyms: def.synonyms || []
                    });
                });
            }
        });
    }
    
    return {
        word,
        phonetic,
        audio,
        definitions,
        allSynonyms: Array.from(allSynonyms),
        sourceUrl: apiData.sourceUrls ? apiData.sourceUrls[0] : null
    };
}

// ===== MAIN SEARCH FUNCTION =====
/**
 * Main function to search for a word
 * @param {string} word - The word to search for
 */
async function searchWord(word) {
    try {
        showLoading(true);
        hideError();
        hideResults();
        hideEmpty();
        
        // Fetch and parse data
        const apiData = await fetchWordData(word);
        const wordData = parseAPIResponse(apiData);
        
        // Store current word info
        currentWord = wordData;
        currentAudioUrl = wordData.audio || null;
        
        // Display results
        displayResults(wordData);
        
    } catch (error) {
        console.error('Search error:', error);
        showError(error.message || ERROR_MESSAGES.NETWORK_ERROR);
    } finally {
        showLoading(false);
    }
}

// ===== DISPLAY FUNCTIONS =====
/**
 * Display word results in the DOM
 * @param {Object} wordData - The parsed word data
 */
function displayResults(wordData) {
    // Set word title and phonetic
    elements.wordTitle.textContent = wordData.word;
    elements.wordPhonetic.textContent = wordData.phonetic || 'Pronunciation not available';
    
    // Set up audio button
    if (wordData.audio) {
        elements.audioButton.disabled = false;
        elements.audioButton.title = 'Play pronunciation';
    } else {
        elements.audioButton.disabled = true;
        elements.audioButton.title = 'No audio available for this word';
    }
    
    // Display meanings and definitions
    displayMeanings(wordData.definitions);
    
    // Display synonyms if available
    if (wordData.allSynonyms && wordData.allSynonyms.length > 0) {
        displaySynonyms(wordData.allSynonyms);
    } else {
        elements.synonymsSection.hidden = true;
    }
    
    // Display source URL if available
    if (wordData.sourceUrl) {
        displaySource(wordData.sourceUrl);
    } else {
        elements.sourceSection.hidden = true;
    }
    
    // Show results section
    showResults();
}

/**
 * Display meanings and definitions
 * @param {Array} definitions - Array of definition objects
 */
function displayMeanings(definitions) {
    if (!definitions || definitions.length === 0) {
        elements.meaningsContainer.innerHTML = '<p>No definitions available.</p>';
        return;
    }
    
    // Group definitions by part of speech
    const groupedByPart = {};
    definitions.forEach(def => {
        if (!groupedByPart[def.part]) {
            groupedByPart[def.part] = [];
        }
        groupedByPart[def.part].push(def);
    });
    
    // Create HTML for each part of speech
    let html = '';
    Object.keys(groupedByPart).forEach(part => {
        html += `<div class="meaning">`;
        html += `<h3 class="part-of-speech"><span class="part-of-speech-text">${escapeHtml(part)}</span></h3>`;
        
        html += `<h4 style="color: var(--text-secondary); margin: var(--spacing-md) 0; font-size: var(--font-size-base);">Definitions</h4>`;
        html += `<ul class="definitions-list">`;
        
        groupedByPart[part].forEach(def => {
            html += `<li class="definition-item">`;
            html += `<div class="definition-text">${escapeHtml(def.meaning)}</div>`;
            
            if (def.example) {
                html += `<div class="definition-example">"${escapeHtml(def.example)}"</div>`;
            }
            
            if (def.synonyms && def.synonyms.length > 0) {
                html += `<div style="margin-top: var(--spacing-md); font-size: var(--font-size-sm); color: var(--text-secondary);">`;
                html += `<strong>Similar:</strong> ${def.synonyms.map(s => `<span style="color: var(--primary-color);">${escapeHtml(s)}</span>`).join(', ')}`;
                html += `</div>`;
            }
            
            html += `</li>`;
        });
        
        html += `</ul>`;
        html += `</div>`;
    });
    
    elements.meaningsContainer.innerHTML = html;
}

/**
 * Display synonyms
 * @param {Array} synonyms - Array of synonym strings
 */
function displaySynonyms(synonyms) {
    if (!synonyms || synonyms.length === 0) {
        elements.synonymsSection.hidden = true;
        return;
    }
    
    // Limit to first 20 synonyms for readability
    const displaySynonyms = synonyms.slice(0, 20);
    
    let html = displaySynonyms
        .map(syn => `<span class="synonym-tag" title="Click to search">${escapeHtml(syn)}</span>`)
        .join('');
    
    elements.synonymsList.innerHTML = html;
    elements.synonymsSection.hidden = false;
    
    // Add click handlers to synonym tags for searching
    document.querySelectorAll('.synonym-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            elements.searchInput.value = tag.textContent;
            searchWord(tag.textContent);
        });
    });
}

/**
 * Display source URL
 * @param {string} sourceUrl - The source URL
 */
function displaySource(sourceUrl) {
    elements.sourceLink.href = sourceUrl;
    elements.sourceLink.textContent = sourceUrl;
    elements.sourceLink.target = '_blank';
    elements.sourceLink.rel = 'noopener noreferrer';
    elements.sourceSection.hidden = false;
}

// ===== UI STATE FUNCTIONS =====
/**
 * Show loading indicator
 * @param {boolean} isLoading - Whether to show loading state
 */
function showLoading(isLoading) {
    elements.loadingIndicator.hidden = !isLoading;
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    elements.errorText.textContent = message;
    elements.errorSection.hidden = false;
    hideResults();
    hideEmpty();
}

/**
 * Hide error message
 */
function hideError() {
    elements.errorSection.hidden = true;
}

/**
 * Show results section
 */
function showResults() {
    elements.resultsSection.hidden = false;
    hideEmpty();
}

/**
 * Hide results section
 */
function hideResults() {
    elements.resultsSection.hidden = true;
}

/**
 * Show empty state
 */
function showEmpty() {
    elements.emptyState.hidden = false;
}

/**
 * Hide empty state
 */
function hideEmpty() {
    elements.emptyState.hidden = true;
}

// ===== UTILITY FUNCTIONS =====
/**
 * Escape HTML special characters to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Debounce function for search
 * Prevents excessive API calls during rapid input
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Validate if a string is a valid word (basic validation)
 * @param {string} word - Word to validate
 * @returns {boolean} - True if valid
 */
function isValidWord(word) {
    return word.length > 0 && /^[a-z\s'-]+$/i.test(word);
}

// ===== ACCESSIBILITY FEATURES =====
/**
 * Set ARIA live region announcements
 * @param {string} message - Message to announce
 */
function announceToScreenReader(message) {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'assertive');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.textContent = message;
    document.body.appendChild(liveRegion);
    
    // Remove after announcement
    setTimeout(() => liveRegion.remove(), 1000);
}

/**
 * Focus management for keyboard navigation
 */
function manageFocus() {
    // Focus on first definition after results load
    const firstDefinition = document.querySelector('.definition-item');
    if (firstDefinition) {
        firstDefinition.focus();
    }
}

// ===== ERROR HANDLING & LOGGING =====
/**
 * Log errors for debugging
 * @param {string} context - Context where error occurred
 * @param {Error} error - Error object
 */
function logError(context, error) {
    console.error(`[${context}] ${error.message}`);
    if (process.env.NODE_ENV === 'development') {
        console.error(error);
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
/**
 * Preload audio for faster playback
 * @param {string} audioUrl - URL of audio to preload
 */
function preloadAudio(audioUrl) {
    if (!audioUrl) return;
    
    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = audioUrl;
}

// ===== START APPLICATION =====
document.addEventListener('DOMContentLoaded', init);

// ===== EXPORTS FOR TESTING (if using modules) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        searchWord,
        parseAPIResponse,
        fetchWordData,
        escapeHtml,
        isValidWord
    };
}
