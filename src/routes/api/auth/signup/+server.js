import { json } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';
import bcrypt from 'bcryptjs';

export async function POST({ request }) {

	const {
		username,
		fullname,
		email,
		password,
		role
	} = await request.json();


	if (!username || !fullname || !email || !password) {
		return json(
			{ error: 'Username, full name, email and password are required.' },
			{ status: 400 }
		);
	}


	const userRole = ['intern', 'mentor'].includes(role)
    ? role
    : 'intern';

	try {

		const db = await getDb();


		const existingUser = await db.get(
			'SELECT id FROM users WHERE user_name = ?',
			[username]
		);


		if (existingUser) {
			return json(
				{ error: 'Username already exists.' },
				{ status: 409 }
			);
		}


		const existingEmail = await db.get(
			'SELECT id FROM users WHERE email = ?',
			[email]
		);


		if (existingEmail) {
			return json(
				{ error: 'Email already exists.' },
				{ status: 409 }
			);
		}


		const hashedPassword = await bcrypt.hash(password, 10);


		const result = await db.run(
	`
	INSERT INTO users
	(user_name, fullname, email, password, role)
	VALUES (?, ?, ?, ?, ?)
	`,
	[
		username,
		fullname,
		email,
		hashedPassword,
		userRole
	]
);

const userId = result.lastID;

// Automatically create mentor profile
if (userRole === 'mentor') {

	await db.run(
		`
		INSERT INTO mentors
		(user_id)
		VALUES (?)
		`,
		[userId]
	);

}


		return json({
			success: true,
			message: 'Account created successfully.'
		});


	} catch(error) {

		console.error(error);

		return json(
			{ error: 'Server error.' },
			{ status:500 }
		);
	}
}