import { getDb } from '$lib/server/db.js';


export async function load() {

    const db = await getDb();


    const deadlines = await db.all(`
        SELECT
            tasks.id,
            tasks.title,
            tasks.due_date,
            users.fullname AS intern_name
        FROM tasks
        JOIN interns
        ON tasks.intern_id = interns.id
        JOIN users
        ON interns.user_id = users.id
        ORDER BY tasks.due_date ASC
    `);


    return {
        deadlines
    };
}