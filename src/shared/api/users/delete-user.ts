export const deleteUser = async (id: string): Promise<void> => {
	const response = await fetch(`/api/users/${id}`, { method: 'DELETE' });

	if (!response.ok) {
		const error = await response.json().catch(() => null);
		throw new Error(error?.detail ?? 'Не удалось удалить пользователя');
	}
};
