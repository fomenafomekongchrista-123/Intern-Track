import { json } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';
import fs from 'fs';
import path from 'path';


export async function POST({ request, locals }) {

	try {

		const db = await getDb();


		// Get uploaded file
		const formData = await request.formData();

		const file = formData.get('report');


		if (!file) {

			return json(
				{
					error: 'No file uploaded'
				},
				{
					status: 400
				}
			);

		}



		// Get logged-in user from session
		const user_id = locals.user?.id;


		if (!user_id) {

			return json(
				{
					error: 'User not authenticated'
				},
				{
					status: 401
				}
			);

		}

        console.log("Logged user:", locals.user);

		// Find the intern profile linked to this user
		const intern = await db.get(
			`
			SELECT id
			FROM interns
			WHERE user_id = ?
			`,
			[user_id]
		);



		if (!intern) {

			return json(
				{
					error: 'Intern profile not found'
				},
				{
					status: 404
				}
			);

		}



		const intern_id = intern.id;



		// Upload directory
		const uploadDir = path.join(
			process.cwd(),
			'uploads',
			'reports'
		);



		if (!fs.existsSync(uploadDir)) {

			fs.mkdirSync(
				uploadDir,
				{
					recursive: true
				}
			);

		}



		// Generate unique file name
		const fileName =
			`${Date.now()}-${file.name}`;



		const filePath = path.join(
			uploadDir,
			fileName
		);



		// Save file
		const buffer = Buffer.from(
			await file.arrayBuffer()
		);



		fs.writeFileSync(
			filePath,
			buffer
		);



		// Store report information in database
		await db.run(
			`
			INSERT INTO reports
			(
				intern_id,
				title,
				type,
				status,
				file_path
			)
			VALUES (?, ?, ?, ?, ?)
			`,
			[
				intern_id,
				file.name,
				file.type,
				'PENDING',
				filePath
			]
		);



		return json(
			{
				success: true,
				message: 'Report uploaded successfully'
			}
		);



	} catch(error) {

		console.error(
			'REPORT UPLOAD ERROR:',
			error
		);


		return json(
			{
				error: 'Upload failed'
			},
			{
				status: 500
			}
		);

	}

}