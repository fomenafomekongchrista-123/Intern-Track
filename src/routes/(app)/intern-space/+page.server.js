import { db } from '$lib/server/db.js';

export async function load({ locals }) {

  if (!locals.user) {
    return {
      user: null,
      intern: null,
      tasks: []
    };
  }

  const user = await db.get(
    `SELECT * FROM users
     WHERE id = ?`,
    [locals.user.id]
  );

  const intern = await db.get(
    `SELECT *
     FROM interns
     WHERE user_id = ?`,
    [locals.user.id]
  );

  const tasks = await db.all(
    `SELECT *
     FROM tasks
     WHERE intern_id = ?
     ORDER BY due_date ASC`,
    [intern?.id]
  );

  return {
    user,
    intern,
    tasks
  };
}