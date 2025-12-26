const API_BASE = 'https://picsum.photos';

let currentPage = 1;
let currentWidth = 300;
let currentHeight = 300;
let currentLimit = 12;

const elements = {
	widthInput: document.getElementById('widthInput'),
	heightInput: document.getElementById('heightInput'),
	refreshBtn: document.getElementById('refreshBtn'),
	loadMoreBtn: document.getElementById('loadMoreBtn'),
	gallery: document.getElementById('gallery'),
	galleryStatus: document.getElementById('galleryStatus'),
	galleryError: document.getElementById('galleryError'),
	themeToggle: document.getElementById('themeToggle'),
};

function initTheme() {
	const savedTheme = localStorage.getItem('gallery_theme') || 'dark';
	document.documentElement.setAttribute('data-theme', savedTheme);
	elements.themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
	elements.themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
	const current = document.documentElement.getAttribute('data-theme');
	const next = current === 'dark' ? 'light' : 'dark';
	document.documentElement.setAttribute('data-theme', next);
	localStorage.setItem('gallery_theme', next);
	elements.themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
}

function validateDimensions(width, height) {
	if (isNaN(width) || isNaN(height) || width < 50 || width > 1200 || height < 50 || height > 1200) {
		throw new Error('Width and height must be between 50 and 1200 pixels');
	}
	return { width, height };
}

function renderImageCard(imageId, width, height) {
	const card = document.createElement('div');
	card.className = 'image-card';
	
	const img = document.createElement('img');
	img.src = `${API_BASE}/${width}/${height}?random=${imageId}`;
	img.alt = `Random image ${imageId}`;
	img.loading = 'lazy';
	
	const info = document.createElement('div');
	info.className = 'image-card-info';
	info.textContent = `${width}×${height}px • #${imageId}`;
	
	card.appendChild(img);
	card.appendChild(info);
	
	return card;
}

function loadImages() {
	try {
		elements.galleryError.classList.add('hidden');
		
		const width = parseInt(elements.widthInput.value, 10);
		const height = parseInt(elements.heightInput.value, 10);
		
		const { width: validWidth, height: validHeight } = validateDimensions(width, height);
		currentWidth = validWidth;
		currentHeight = validHeight;
		currentPage = 1;
		
		elements.gallery.innerHTML = '';
		
		showStatus(`Loading ${currentLimit} images...`);
		
		for (let i = 0; i < currentLimit; i++) {
			const imageId = currentPage + i;
			const card = renderImageCard(imageId, currentWidth, currentHeight);
			elements.gallery.appendChild(card);
		}
		
		showStatus(`Loaded ${currentLimit} images (${currentWidth}×${currentHeight}px)`);
	} catch (error) {
		showError(error.message);
	}
}

function addMoreImages() {
	try {
		elements.galleryError.classList.add('hidden');
		currentPage += currentLimit;
		
		showStatus(`Loading more images...`);
		
		for (let i = 0; i < currentLimit; i++) {
			const imageId = currentPage + i;
			const card = renderImageCard(imageId, currentWidth, currentHeight);
			elements.gallery.appendChild(card);
		}
		
		showStatus(`Loaded ${currentLimit} more images (total: ${currentPage + currentLimit})`);
	} catch (error) {
		showError(error.message);
	}
}

function showStatus(message) {
	elements.galleryStatus.textContent = message;
}

function showError(message) {
	elements.galleryError.textContent = message;
	elements.galleryError.classList.remove('hidden');
}

function initEventListeners() {
	elements.refreshBtn.addEventListener('click', loadImages);
	elements.loadMoreBtn.addEventListener('click', addMoreImages);
	
	elements.widthInput.addEventListener('change', loadImages);
	elements.heightInput.addEventListener('change', loadImages);
}

document.addEventListener('DOMContentLoaded', () => {
	initTheme();
	initEventListeners();
	loadImages();
});
