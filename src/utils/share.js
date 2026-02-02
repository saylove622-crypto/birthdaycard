/**
 * Generate a shareable URL with the recipient's name
 * @param {string} name - The recipient's name
 * @returns {string} - The shareable URL
 */
export function generateShareUrl(name) {
    const baseUrl = window.location.origin + window.location.pathname;
    if (name) {
        return `${baseUrl}?name=${encodeURIComponent(name)}`;
    }
    return baseUrl;
}

/**
 * Copy text to clipboard
 * @param {string} text - The text to copy
 * @returns {Promise<boolean>} - Whether the copy was successful
 */
export async function copyToClipboard(text) {
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }

        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        return success;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
}

/**
 * Get the recipient name from URL parameters
 * @returns {string|null} - The recipient's name or null
 */
export function getNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    return name ? decodeURIComponent(name) : null;
}
