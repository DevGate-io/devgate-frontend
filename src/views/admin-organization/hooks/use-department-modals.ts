'use client';

import { useState } from 'react';
import type { DepartmentType } from '@/entities/organization';
import type { DepartmentModalStateType } from '@/views/admin-organization/types';

const CLOSED_MODAL: DepartmentModalStateType = { kind: 'closed' };

export const useDepartmentModals = () => {
	const [modal, setModal] = useState<DepartmentModalStateType>(CLOSED_MODAL);

	return {
		modal,
		handlers: {
			handleOpenCreate: (parent: DepartmentType | null) =>
				setModal({ kind: 'create', parent }),
			handleOpenEdit: (department: DepartmentType) =>
				setModal({ kind: 'edit', department }),
			handleOpenDelete: (department: DepartmentType) =>
				setModal({ kind: 'delete', department }),
			handleClose: () => setModal(CLOSED_MODAL),
		},
	};
};
