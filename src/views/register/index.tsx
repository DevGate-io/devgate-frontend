import { RegisterFormCard } from '@/views/register/ui/form';
import css from './index.module.css';

export const RegisterView = () => {
	return (
		<div className={css.root}>
			<RegisterView.Form />
		</div>
	);
};

RegisterView.Form = RegisterFormCard;