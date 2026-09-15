export const getSummaryPreview = (content: string, maxLines = 3): string =>
	content
		.split('\n')
		.map((line) =>
			line
				.replace(/^#{1,3}\s+/, '')
				.replace(/^[-*]\s+/, '')
				.trim(),
		)
		.filter(Boolean)
		.slice(0, maxLines)
		.join(' ')
		.replace(/\*\*/g, '')
		.replace(/`/g, '');
