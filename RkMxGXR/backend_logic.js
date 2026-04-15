export async function renderMarkdown() {
    const markdownContainer = document.getElementById('markdown-container');
    
    try {
        const response = await fetch('developer_hub.md');
        const text = await response.text();
        

        marked.setOptions({
            highlight: function(code) {
                return code; // Simple return, CSS handles code block style
            },
            breaks: true,
            gfm: true
        });

        markdownContainer.innerHTML = marked.parse(text);
        

        lucide.createIcons();
    } catch (err) {
        markdownContainer.innerHTML = `<p class="text-red-400">Failed to load documentation.</p>`;
    }
}
