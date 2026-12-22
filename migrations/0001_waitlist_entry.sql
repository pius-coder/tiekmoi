-- Liste d'attente du lancement (05-merise.md, RG-20). Une ligne par email, sans autre
-- donnée personnelle que celles que la personne saisit elle-même.
CREATE TABLE IF NOT EXISTS waitlist_entry (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source TEXT NOT NULL,
  sector TEXT,
  city TEXT,
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS waitlist_entry_source_idx ON waitlist_entry (source);
