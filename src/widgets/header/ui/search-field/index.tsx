'use client';

import { TextInput } from '@mantine/core';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import { useId } from 'react';
import { HEADER_LABELS } from '@/widgets/header/constants';
import { useSearchHotkey } from '@/widgets/header/hooks/use-search-hotkey';
import css from './index.module.css';

export const SearchField = () => {
	const inputId = useId();
	const { inputRef, hotkey } = useSearchHotkey();

	return (
		<search className={css.root}>
			<label htmlFor={inputId} className={css.label}>
				{HEADER_LABELS.search.label}
			</label>
			<TextInput
				ref={inputRef}
				id={inputId}
				placeholder={HEADER_LABELS.search.placeholder}
				aria-keyshortcuts={hotkey?.ariaKeyShortcuts}
				leftSection={
					<MagnifyingGlassIcon size={18} weight='light' aria-hidden />
				}
				rightSection={hotkey && <kbd className={css.kbd}>{hotkey.label}</kbd>}
				rightSectionPointerEvents='none'
				classNames={{ wrapper: css.wrapper, input: css.input }}
			/>
		</search>
	);
};
