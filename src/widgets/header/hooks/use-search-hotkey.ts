'use client';

import { useHotkeys, useOs } from '@mantine/hooks';
import { useRef } from 'react';
import { HEADER_LABELS } from '@/widgets/header/constants';

const MAC_OS = new Set(['macos', 'ios']);

export const useSearchHotkey = () => {
	const inputRef = useRef<HTMLInputElement>(null);
	// `useOs` resolves in an effect ('undetermined' on the server and the first
	// client render), so the hint appears only after hydration — no mismatch.
	const os = useOs();

	const handleFocus = () => {
		inputRef.current?.focus();
	};

	useHotkeys([['mod+K', handleFocus]]);

	const hotkey =
		os === 'undetermined'
			? null
			: MAC_OS.has(os)
				? HEADER_LABELS.search.hotkey.mac
				: HEADER_LABELS.search.hotkey.other;

	return { inputRef, hotkey };
};
