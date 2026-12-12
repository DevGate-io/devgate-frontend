import { Badge } from '@mantine/core';
import type { FC } from 'react';
import css from '../../index.module.css';

type ServiceCardTagsProps = {
	tags: string[];
};

export const ServiceCardTags: FC<ServiceCardTagsProps> = ({ tags }) => {
	if (tags.length === 0) {
		return null;
	}

	return (
		<ul className={css.tags}>
			{tags.map((tag) => (
				<li key={tag}>
					<Badge variant='light' color='lavender' radius='sm' size='xs'>
						{tag}
					</Badge>
				</li>
			))}
		</ul>
	);
};
