'use client';

import { ActionIcon, Button, Modal } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDisclosure } from '@mantine/hooks';
import { useCallback, type FC } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { TeamRole, type TeamType } from '@/entities/team';
import { deleteTeam } from '@/shared/api/teams/delete-team';
import { TEAM_QUERY_KEYS } from '@/shared/api/teams/query-keys';
import { pageConfig } from '@/shared/config/page.config';
import { formatDate } from '@/shared/lib/format-date';
import {
	formatRussianCount,
	RUSSIAN_PLURAL_FORMS,
} from '@/shared/lib/format-russian-count';
import { TEAMS_LABELS } from '@/views/teams/constants';
import css from './index.module.css';

type TeamCardProps = {
	team: TeamType;
	servicesCount: number;
};

export const TeamCard: FC<TeamCardProps> = ({ team, servicesCount }) => {
	const router = useRouter();
	const queryClient = useQueryClient();
	const [opened, { open, close }] = useDisclosure(false);

	const ownersCount = team.members.filter(
		(member) => member.role === TeamRole.OWNER,
	).length;

	const deleteMutation = useMutation(() => deleteTeam(team.id), {
		onSuccess: async () => {
			notifications.show({
				color: 'green',
				title: TEAMS_LABELS.deleteSuccessTitle,
				message: TEAMS_LABELS.deleteSuccessMessage,
			});
			await queryClient.invalidateQueries([TEAM_QUERY_KEYS.LIST]);
			router.refresh();
		},
		onError: (error) => {
			notifications.show({
				color: 'red',
				title: TEAMS_LABELS.deleteErrorTitle,
				message:
					error instanceof Error ? error.message : TEAMS_LABELS.deleteError,
			});
		},
	});

	const handleDelete = useCallback(() => {
		close();
		deleteMutation.mutate();
	}, [close, deleteMutation]);

	return (
		<>
			<article className={css.root}>
				<header className={css.head}>
					<h2 className={css.name}>
						<Link
							className={css.nameLink}
							href={`${pageConfig.teams}/${team.id}`}
						>
							{team.name}
						</Link>
					</h2>
				</header>

				{team.description && (
					<p className={css.description}>{team.description}</p>
				)}

				<dl className={css.meta}>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>состав</dt>
						<dd className={css.metaValue}>
							{formatRussianCount(
								team.members.length,
								RUSSIAN_PLURAL_FORMS.members,
							)}
						</dd>
					</div>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>{TEAMS_LABELS.ownersCount}</dt>
						<dd className={css.metaValue}>{ownersCount}</dd>
					</div>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>сервисов</dt>
						<dd className={css.metaValue}>
							{formatRussianCount(servicesCount, RUSSIAN_PLURAL_FORMS.services)}
						</dd>
					</div>
					<div className={css.metaItem}>
						<dt className={css.metaLabel}>создана</dt>
						<dd className={css.metaValue}>
							<time dateTime={team.createdAt}>
								{formatDate(team.createdAt)}
							</time>
						</dd>
					</div>
				</dl>

				<div className={css.actions}>
					<Button
						onClick={() => router.push(`${pageConfig.teams}/${team.id}/edit`)}
						variant='subtle'
						color='gray'
						size='compact-sm'
					>
						<IconPencil aria-hidden='true' size={16} />
						{TEAMS_LABELS.editTeam}
					</Button>

					<ActionIcon
						variant='subtle'
						color='red'
						aria-label={TEAMS_LABELS.deleteTeam}
						onClick={open}
						loading={deleteMutation.isLoading}
					>
						<IconTrash aria-hidden='true' size={16} />
					</ActionIcon>
				</div>
			</article>

			<Modal
				opened={opened}
				onClose={close}
				title={TEAMS_LABELS.deleteConfirmTitle}
				size='sm'
			>
				<p>{TEAMS_LABELS.deleteConfirmMessage.replace('{name}', team.name)}</p>
				<div className={css.modalActions}>
					<Button variant='subtle' onClick={close} type='button'>
						Отмена
					</Button>
					<Button
						color='red'
						onClick={handleDelete}
						loading={deleteMutation.isLoading}
					>
						Удалить
					</Button>
				</div>
			</Modal>
		</>
	);
};
