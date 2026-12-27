-- Plan par défaut de chaque espace et ses quotas (RG-05, D-015, 04-acces.md §6).
INSERT INTO plan (code, name, limits) VALUES (
  'free',
  'Gratuit',
  '{"pages":3,"members":1,"storage_mb":250,"links":25,"links_per_page":5,"analytics_days":90}'
);
