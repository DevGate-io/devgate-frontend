'use client';

import { Badge } from '@mantine/core';
import type { FC } from 'react';
import type { ReadmePushEventType } from '@/entities/readme';
import { README_SKIP_REASON_LABEL } from '@/entities/readme/labels';
import { formatDateTime } from '@/shared/lib/format-date-time';
import { ContentBuilder } from '@/shared/ui/content-builder';
import { ADMIN_README_LABELS } from '@/views/admin-readme/constants';
import css from './index.module.css';

type PushEventsPanelProps = {
	events: ReadmePushEventType[];
};

export const PushEventsPanel: FC<PushEventsPanelProps> = ({ events }) => {
	return (
		<section className={css.root}>
			<header>
				<h2 className={css.title}>{ADMIN_README_LABELS.pushEvents.title}</h2>
				<p className={css.description}>
					{ADMIN_README_LABELS.pushEvents.description}
				</p>
			</header>

			<ContentBuilder
				data={events}
				emptyState={{
					title: ADMIN_README_LABELS.pushEvents.emptyTitle,
					description: ADMIN_README_LABELS.pushEvents.emptyDescription,
				}}
			>
				{(items) => (
					<ul className={css.list}>
						{items.map((event) => (
							<li key={event.id}>
								<article className={css.card}>
									<header className={css.cardHead}>
										<div>
											<h3 className={css.repo}>{event.repoFullName}</h3>
											<p className={css.meta}>
												<span>{event.branch}</span>
												<span>
													{ADMIN_README_LABELS.pushEvents.delivery}:{' '}
													{event.deliveryId ?? event.id}
												</span>
											</p>
										</div>
										<time className={css.time} dateTime={event.createdAt}>
											{formatDateTime(event.createdAt)}
										</time>
									</header>

									<div className={css.targets}>
										<span className={css.targetsLabel}>
											{ADMIN_README_LABELS.pushEvents.targets}
										</span>
										{event.targets.length === 0 ? (
											<span className={css.noTargets}>
												{ADMIN_README_LABELS.pushEvents.noTargets}
											</span>
										) : (
											<ul className={css.targetList}>
												{event.targets.map((target) => (
													<li
														key={`${target.serviceId}:${target.settingsId}`}
														className={css.target}
													>
														<Badge variant='light' color='gray' radius='sm'>
															{ADMIN_README_LABELS.pushEvents.targetStatus[
																target.status
															] ?? target.status}
														</Badge>
														{target.reason && (
															<span className={css.reason}>
																{README_SKIP_REASON_LABEL[target.reason] ??
																	target.reason}
															</span>
														)}
													</li>
												))}
											</ul>
										)}
									</div>
								</article>
							</li>
						))}
					</ul>
				)}
			</ContentBuilder>
		</section>
	);
};
