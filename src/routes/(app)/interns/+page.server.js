import { fail } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';
import bcrypt from 'bcryptjs';

export async function load() {
	const db = await getDb();

	const interns = await db.all(`
		SELECT
			i.*,
			u.fullname,
			u.email,
			mu.fullname AS mentor_fullname
		FROM interns i
		JOIN users u
			ON i.user_id = u.id
		LEFT JOIN mentors m
			ON i.mentor_id = m.id
		LEFT JOIN users mu
			ON m.user_id = mu.id
		ORDER BY u.fullname
	`);

	return {
		interns
	};
}

export async function load({ locals }) {

    const db = await getDb();


    const internId = locals.user.id;


    const tasks = await db.all(
        `
        SELECT *
        FROM tasks
        WHERE intern_id = ?
        ORDER BY created_at DESC
        `,
        [internId]
    );


    return {
        tasks
    };
}
export const actions = {
	default: async ({ request }) => {
		const db = await getDb();

		const formData = await request.formData();

		const fullname = formData.get('name');
		const email = formData.get('email');
		const school = formData.get('school');
		const cohort = formData.get('cohort');
		const mentor_id = formData.get('mentor_id');
		const start_date = formData.get('start_date');
		const end_date = formData.get('end_date');
		const status = formData.get('status');


		if (!fullname || !email || !school || !start_date || !end_date) {
			return fail(400, {
				error: 'Required fields are missing'
			});
		}


		try {

			// Temporary password for new intern
			const temporaryPassword = '123456';

			// Hash password before saving
			const hashedPassword = await bcrypt.hash(
				temporaryPassword,
				10
			);


			// Create user account
			const result = await db.run(
				`
				INSERT INTO users
				(user_name, fullname, email, password, role)
				VALUES (?, ?, ?, ?, ?)
				`,
				[
					email,
					fullname,
					email,
					hashedPassword,
					'intern'
				]
			);


			const user_id = result.lastID;


			// Create intern profile
			await db.run(
				`
				INSERT INTO interns
				(
					user_id,
					mentor_id,
					school,
					email,
					cohort,
					start_date,
					end_date,
					status
				)
				VALUES (?, ?, ?, ?, ?, ?, ?, ?)
				`,
				[
					user_id,
					mentor_id || null,
					school,
					email,
					cohort || null,
					start_date,
					end_date,
					status || 'ONBOARDING'
				]
			);


			return {
				success: true
			};


		} catch (err) {
			console.error(err);

			return fail(500, {
				error: err.message
			});
		}
	}
};