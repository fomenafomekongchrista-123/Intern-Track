import { error, fail } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';


export async function load({ params }) {

	const db = await getDb();


	const intern = await db.get(
		`
		SELECT
			i.*,
			u.fullname,
			u.email
		FROM interns i
		JOIN users u
			ON i.user_id = u.id
		WHERE i.id = ?
		`,
		[params.id]
	);


	if (!intern) {
		throw error(404, 'Intern not found');
	}


	const tasks = await db.all(
		`
		SELECT *
		FROM tasks
		WHERE intern_id = ?
		ORDER BY created_at DESC
		`,
		[params.id]
	);


	return {
		intern,
		tasks
	};
}



export const actions = {

	addTask: async ({ request, params }) => {

		const db = await getDb();


		const formData = await request.formData();


		const title = formData.get('title');
		const description = formData.get('description');
		const priority = formData.get('priority');


		// Validation
		if (!title) {
			return fail(400, {
				error: 'Task title is required'
			});
		}


		await db.run(
			`
			INSERT INTO tasks
			(
				title,
				description,
				priority,
				status,
				intern_id,
				created_at
			)
			VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
			`,
			[
				title,
				description,
				priority,
				'TODO',
				params.id
			]
		);


		return {
			success: true
		};
	}

};