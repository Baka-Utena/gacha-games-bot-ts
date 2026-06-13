import BetterSqlite3 from 'better-sqlite3';

const filepath: string = './db/pulls.db';
const db: BetterSqlite3.Database = new BetterSqlite3(filepath);

db.pragma('journal_mode = WAL');

db.exec(`
	CREATE TABLE IF NOT EXISTS pulls (
	    ID INTEGER PRIMARY KEY,
		UserId INTEGER NOT NULL,
		ItemPulled TEXT NOT NULL,
        PullDate TEXT NOT NULL
	);
`);

export default db;
