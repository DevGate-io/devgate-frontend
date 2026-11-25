'use client';

import { Badge as MantineBadge } from '@mantine/core';
import css from './index.module.css';

const Badge = MantineBadge.extend({
	classNames: css,
});

export default Badge;
