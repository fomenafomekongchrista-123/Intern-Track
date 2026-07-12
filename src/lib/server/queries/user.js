import { db } from '$lib/server/db.js';


// Find user by username
export async function findUserByUsername(username) {
	return await db.get(
		'SELECT * FROM users WHERE username = ?',
		[username]
	);
}


// Find user by ID
export async function findUserById(id) {
	return await db.get(
		'SELECT * FROM users WHERE id = ?',
		[id]
	);
}


// Create user
export async function createUser(username, password, role = 'intern') {
	return await db.run(
		'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
		[
			username,
			password,
			role
		]
	);
}


// Update user profile
export async function updateUser({ id, name, email }) {

	return await db.run(
		`UPDATE users 
		 SET name = ?, email = ?
		 WHERE id = ?`,
		[
			name,
			email,
			id
		]
	);
}