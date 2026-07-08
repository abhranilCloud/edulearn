const Database = require('better-sqlite3'); const path = require('path'); const db = new Database(path.join(__dirname, '../edulearn.db')); db.pragma('journal_mode = WAL'); db.exec("CREATE TABLE IF NOT EXISTS courses (id TEXT PRIMARY KEY, title TEXT NOT NULL, category TEXT, instructor TEXT); CREATE TABLE IF NOT EXISTS quizzes (id TEXT PRIMARY KEY, course_id TEXT NOT NULL, title TEXT NOT NULL, passing_score INTEGER DEFAULT 70);"); module.exports = db;

// WAL journal mode

// WAL mode
