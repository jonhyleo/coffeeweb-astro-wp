import PhotoSwipeLightbox from "photoswipe/lightbox";

export function formatDate(dateStr: string): string {
	const date = new Date(dateStr);

	return new Intl.DateTimeFormat("es-ES", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
	}).format(date);
}

export function formatPrice(amount: number): string {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	}).format(amount);
}

export function nullToEmptyString(any: unknown) {
	return any ?? "";
}

export function setupPhotoSwipe(gallerySelector: string): () => void {
	let lightbox: PhotoSwipeLightbox | undefined;

	const destroy = () => {
		lightbox?.destroy();
		lightbox = undefined;
	};

	const setup = () => {
		destroy();

		if (!document.querySelector(gallerySelector)) return;

		lightbox = new PhotoSwipeLightbox({
			gallery: gallerySelector,
			children: "a",
			pswpModule: () => import("photoswipe"),
		});
		lightbox.init();
	};

	setup();
	document.addEventListener("astro:before-swap", destroy);
	document.addEventListener("astro:page-load", setup);

	return () => {
		destroy();
		document.removeEventListener("astro:before-swap", destroy);
		document.removeEventListener("astro:page-load", setup);
	};
}
