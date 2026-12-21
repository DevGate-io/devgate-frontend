'use client';

import { useState } from 'react';
import { useReadmeDocs } from '@/views/service-detail/ui/docs-tab/hooks/use-readme-docs';

export const useDocsTab = (
	serviceId: string,
	linkedGenerationId: string | null,
	onCloseLinkedGeneration: () => void,
) => {
	const docs = useReadmeDocs(serviceId);
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [generateOpen, setGenerateOpen] = useState(false);
	const [generationId, setGenerationId] = useState<string | null>(null);

	const pendingReviews = docs.generations.filter(
		(generation) => generation.reviewStatus === 'pending',
	).length;
	const isGenerateDisabled = docs.settings
		? !docs.settings.configured || (!docs.settings.enabled && !docs.isAdmin)
		: true;

	return {
		state: {
			...docs,
			settingsOpen,
			generateOpen,
			generationId: linkedGenerationId ?? generationId,
			pendingReviews,
			isGenerateDisabled,
		},
		handlers: {
			openSettings: () => setSettingsOpen(true),
			closeSettings: () => setSettingsOpen(false),
			openGenerate: () => setGenerateOpen(true),
			closeGenerate: () => setGenerateOpen(false),
			openGeneration: (id: string) => setGenerationId(id),
			closeGeneration: () => {
				setGenerationId(null);
				if (linkedGenerationId) {
					onCloseLinkedGeneration();
				}
			},
		},
	};
};
