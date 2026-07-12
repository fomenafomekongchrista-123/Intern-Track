import { fail } from '@sveltejs/kit';
import { findUserById, updateUser } from '$lib/server/queries/users.js';
import bcrypt from 'bcryptjs';
import { db } from '$lib/server/db.js';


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

	// Update profile information
	updateProfile: async ({ request, locals }) => {

		const data = await request.formData();

		const name = data.get('name')?.trim();
		const email = data.get('email')?.trim();


		if (!name || !email) {
			return fail(400, {
				profileError: 'Name and email are required'
			});
		}


		await updateUser({
			id: locals.user.id,
			name,
			email
		});


		return {
			profileSuccess: 'Profile updated successfully'
		};
	},



	// Update password
	updatePassword: async ({ request, locals }) => {

		const data = await request.formData();

		const current = data.get('current_password');
		const newPass = data.get('new_password');
		const confirmPass = data.get('confirm_password');


		if (!current || !newPass || !confirmPass) {

			return fail(400, {
				passError: 'All password fields are required'
			});
		}



		if (newPass !== confirmPass) {

			return fail(400, {
				passError: 'New passwords do not match'
			});
		}



		if (newPass.length < 6) {

			return fail(400, {
				passError: 'Password must be at least 6 characters'
			});
		}



		// Get current user from database
		const user = await db.get(
			`SELECT * FROM users WHERE id = ?`,
			[
				locals.user.id
			]
		);



		if (!user) {

			return fail(404, {
				passError: 'User not found'
			});
		}



		// Check old password
		const valid = await bcrypt.compare(
			current,
			user.password
		);



		if (!valid) {

			return fail(400, {
				passError: 'Current password is incorrect'
			});
		}



		// Hash new password
		const hashed = await bcrypt.hash(
			newPass,
			10
		);



		// Save new password
		await db.run(
			`UPDATE users SET password = ? WHERE id = ?`,
			[
				hashed,
				locals.user.id
			]
		);



		return {
			passSuccess: 'Password updated successfully'
		};
	}

};