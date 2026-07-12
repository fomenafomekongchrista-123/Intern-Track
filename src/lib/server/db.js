import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
let dbInstance = null;

export async function getDb() {
	if (!dbInstance) {
		dbInstance = await open({
			filename: path.resolve(process.cwd(),'interntrack.db'),
			driver: sqlite3.Database
		});

		await dbInstance.exec(`
			 DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT UNIQUE NOT NULL,
    fullname TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'intern',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

  CREATE TABLE IF NOT EXISTS sessions (
    id         TEXT PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at DATETIME NOT NULL
  );

  CREATE TABLE IF NOT EXISTS mentors (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    title         TEXT,
    department    TEXT,
    response_rate INTEGER DEFAULT 98
  );

  CREATE TABLE IF NOT EXISTS interns (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    mentor_id   INTEGER REFERENCES mentors(id),
    school      TEXT NOT NULL,
    email      TEXT UNIQUE NOT NULL,
    level       TEXT,
    github      TEXT,
    department  TEXT,
    cohort      INTEGER,
    start_date  TEXT NOT NULL,
    end_date    TEXT NOT NULL,
    progress    INTEGER DEFAULT 0,
    status      TEXT CHECK(status IN ('ACTIVE','ONBOARDING','COMPLETED')) DEFAULT 'ONBOARDING',
    theme       TEXT,
    theme_desc  TEXT,
    tech_stack  TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    intern_id   INTEGER REFERENCES interns(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    description TEXT,
    priority    TEXT CHECK(priority IN ('LOW','NORMAL','HIGH')) DEFAULT 'NORMAL',
    status      TEXT CHECK(status IN ('TODO','IN_PROGRESS','DONE')) DEFAULT 'TODO',
    due_date    TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reports (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    intern_id   INTEGER REFERENCES interns(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    type        TEXT,
    status      TEXT CHECK(status IN ('PENDING','VALIDATED','REVIEWED')) DEFAULT 'PENDING',
    file_path   TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    action      TEXT NOT NULL,
    category    TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS deadlines (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    intern_id   INTEGER REFERENCES interns(id),
    mentor_id   INTEGER REFERENCES mentors(id),
    title       TEXT NOT NULL,
    due_date    TEXT NOT NULL,
    type        TEXT,
    is_overdue  INTEGER DEFAULT 0
  );
		`);
	}

	return dbInstance;
}