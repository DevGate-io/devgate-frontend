'use client';

import { SegmentedControl as MantineSegmentedControl } from '@mantine/core';
import css from './index.module.css';

const SegmentedControl = MantineSegmentedControl.extend({
	classNames: css,
});

export default SegmentedControl;
