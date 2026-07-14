import { fail } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';
import {
	findUserById,
	updateUser
} from '$lib/server/queries/user.js';

import bcrypt from 'bcryptjs';

export async function load({ locals }) {

	if (!locals.user) {
		return {
			user: null
		};
	}

	const user = await findUserById(locals.user.id);

	return {
		user
	};
}

export const actions = {

	updateProfile: async ({ request, locals }) => {

		const form = await request.formData();

		const fullname = form.get('fullname')?.trim();
		const email = form.get('email')?.trim();

		if (!fullname || !email) {
			return fail(400, {
				profileError: 'Full name and email are required.'
			});
		}

		await updateUser({
			id: locals.user.id,
			fullname,
			email
		});

		return {
			profileSuccess: 'Profile updated successfully.'
		};
	},

	updatePassword: async ({ request, locals }) => {

		const db = await getDb();

		const form = await request.formData();

		const current = form.get('current_password');
		const newPassword = form.get('new_password');
		const confirm = form.get('confirm_password');

		if (!current || !newPassword || !confirm) {
			return fail(400, {
				passError: 'All password fields are required.'
			});
		}

		if (newPassword !== confirm) {
			return fail(400, {
				passError: 'Passwords do not match.'
			});
		}

		if (newPassword.length < 6) {
			return fail(400, {
				passError: 'Password must contain at least 6 characters.'
			});
		}

		const user = await findUserById(locals.user.id);

		if (!user) {
			return fail(404, {
				passError: 'User not found.'
			});
		}

		const valid = await bcrypt.compare(
			current,
			user.password
		);

		if (!valid) {
			return fail(400, {
				passError: 'Current password is incorrect.'
			});
		}

		const hashed = await bcrypt.hash(
			newPassword,
			10
		);

		await db.run(
			`UPDATE users
			 SET password = ?
			 WHERE id = ?`,
			[
				hashed,
				locals.user.id
			]
		);

		return {
			passSuccess: 'Password updated successfully.'
		};
	}

};