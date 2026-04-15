import { renderMarkdown } from './backend_logic.js';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initClassifier();
    renderMarkdown();
});

function initClassifier() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('audio-upload');
    const uploadPrompt = document.getElementById('upload-prompt');
    const previewState = document.getElementById('preview-state');
    const audioPlayer = document.getElementById('audio-player');
    const fileNameDisplay = document.getElementById('file-name');
    const fileSizeDisplay = document.getElementById('file-size');
    const removeFileBtn = document.getElementById('remove-file');
    const predictBtn = document.getElementById('predict-btn');
    const resultScreen = document.getElementById('result-screen');
    const resultContent = document.getElementById('result-content');
    const loadingSpinner = document.getElementById('loading-spinner');
    const genreText = document.getElementById('predicted-genre');
    const confidenceVal = document.getElementById('confidence-val');
    const confidenceBar = document.getElementById('confidence-bar');
    const resetBtn = document.getElementById('reset-btn');

    const genres = ["Rock", "Jazz", "Classical", "Hip Hop", "Disco", "Blues", "Country", "Metal", "Reggae", "Pop"];


    dropZone.addEventListener('click', () => fileInput.click());
    
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('border-cyan-500/50', 'bg-cyan-500/5');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('border-cyan-500/50', 'bg-cyan-500/5');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length) handleFile(files[0]);
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        if (!file.type.startsWith('audio/')) {
            alert('Please upload an audio file (.mp3, .wav)');
            return;
        }

        fileNameDisplay.textContent = file.name;
        fileSizeDisplay.textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
        
        const url = URL.createObjectURL(file);
        audioPlayer.src = url;

        uploadPrompt.classList.add('hidden');
        previewState.classList.remove('hidden');
    }

    removeFileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetUI();
    });

    predictBtn.addEventListener('click', async () => {
        resultScreen.classList.remove('hidden');
        loadingSpinner.classList.remove('hidden');
        resultContent.classList.add('hidden');


        await new Promise(resolve => setTimeout(resolve, 2500));

        const randomGenre = genres[Math.floor(Math.random() * genres.length)];
        const randomConf = (Math.random() * (99 - 85) + 85).toFixed(1);

        genreText.textContent = randomGenre.toUpperCase();
        confidenceVal.textContent = `${randomConf}%`;
        confidenceBar.style.width = `${randomConf}%`;

        loadingSpinner.classList.add('hidden');
        resultContent.classList.remove('hidden');
        
        gsap.from("#result-content", {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    resetBtn.addEventListener('click', resetUI);

    function resetUI() {
        resultScreen.classList.add('hidden');
        previewState.classList.add('hidden');
        uploadPrompt.classList.remove('hidden');
        fileInput.value = '';
        audioPlayer.src = '';
        dropZone.classList.remove('border-cyan-500/50', 'bg-cyan-500/5');
    }
}
