import { findSession } from '$lib/server/queries/sessions.js';

export async function handle({ event, resolve }) {

	const sessionId = event.cookies.get('session_id');

	console.log('Cookie:', sessionId);

	event.locals.user = null;

	if (sessionId) {

		try {

			const session = await findSession.get(sessionId);

			console.log('Session:', session);

			if (session) {

				event.locals.user = {
					id: session.user_id,
					fullname: session.fullname,
					role: session.role,
					avatar: session.avatar
				};

			}

		} catch(error) {
			console.error('Session error:', error);
		}
	}

	console.log('Locals user:', event.locals.user);

	return resolve(event);
}