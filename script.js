document.addEventListener('DOMContentLoaded', () => {

	document.querySelectorAll('.image-slider').forEach((slider) => {
		
		const splitter = slider.querySelector('.image-slider-splitter');
		const imageRight = slider.querySelector('.image-slider-image-right');

		let cursorOffsetInSplitter = 0;
		let splitterIsDragging = false;

		const startAction = (clientX) => {
			splitterIsDragging = true;
			cursorOffsetInSplitter = clientX - splitter.offsetLeft;
		};

		const whileAction = (clientX) => {
			if (!splitterIsDragging) return;
			const newSplitterLeft = Math.max(0, Math.min(imageRight.clientWidth - splitter.clientWidth, clientX - cursorOffsetInSplitter));
			splitter.style.left = `${newSplitterLeft}px`;
			imageRight.style.clipPath = `inset(0 0 0 ${newSplitterLeft + (splitter.clientWidth / 2)}px)`;
		};

		const endAction = () => {
			splitterIsDragging = false;
		};
		
		// Mouse
		splitter.addEventListener('mousedown', (e) => startAction(e.clientX));
		document.addEventListener('mousemove', (e) => whileAction(e.clientX));
		document.addEventListener('mouseup'  , (e) => endAction());

		// Touch
		splitter.addEventListener('touchstart', (e) => { e.preventDefault(); startAction(e.touches[0].clientX); }, { passive: false });
		document.addEventListener('touchmove',  (e) => { e.preventDefault(); whileAction(e.touches[0].clientX); }, { passive: false });
		document.addEventListener('touchend',   (e) => { e.preventDefault(); endAction(); });
		
	});

});