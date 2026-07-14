import { getDb } from '$lib/server/db.js';

// Find user by username
export async function findUserByUsername(username) {
	const db = await getDb();

	return db.get(
		'SELECT * FROM users WHERE user_name = ?',
		[username]
	);
}

// Find user by ID
export async function findUserById(id) {
	const db = await getDb();

	return db.get(
		'SELECT * FROM users WHERE id = ?',
		[id]
	);
}

// Create user
export async function createUser(user_name, fullname, email, password, role = 'intern') {
	const db = await getDb();

	return db.run(
		`INSERT INTO users
		(user_name, fullname, email, password, role)
		VALUES (?, ?, ?, ?, ?)`,
		[
			user_name,
			fullname,
			email,
			password,
			role
		]
	);
}

// Update user profile
export async function updateUser({ id, name, email }) {
	const db = await getDb();

	return db.run(
		`UPDATE users
		 SET fullname = ?, email = ?
		 WHERE id = ?`,
		[
			name,
			email,
			id
		]
	);
}