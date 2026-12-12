'use client';

import { useRouter } from 'next/navigation';

export const usePageHeader = () => {
	const router = useRouter();

	const handleBack = () => router.back();

	return { handleBack };
};
