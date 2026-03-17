document.addEventListener('DOMContentLoaded', () => {

	document.querySelectorAll('.image-slider').forEach((slider) => {
		
		const splitter = slider.querySelector('.image-slider-splitter');
		const imageRight = slider.querySelector('.image-slider-image-right');

		let cursorOffsetInSplitter = 0;
		let splitterIsDragging = false;

		splitter.addEventListener('mousedown', (e) => {
			splitterIsDragging = true;
			cursorOffsetInSplitter = e.clientX - splitter.offsetLeft;
		});

		document.addEventListener('mousemove', (e) => {
			if (!splitterIsDragging) return;
			const newSplitterLeft = Math.max(0, Math.min(imageRight.clientWidth - splitter.clientWidth, e.clientX - cursorOffsetInSplitter));
			splitter.style.left = `${newSplitterLeft}px`;
			imageRight.style.clipPath = `inset(0 0 0 ${newSplitterLeft + (splitter.clientWidth / 2)}px)`;
		});

		document.addEventListener('mouseup', () => {
			splitterIsDragging = false;
		});
		
	});

});