-- Création de la table event_config
CREATE TABLE event_config (
    id int PRIMARY KEY,
    title text,
    date text,
    time text,
    lieu text,
    "desc" text,
    price int,
    capacity int,
    affiche text,
    logo text,
    color text,
    event_dt text,
    has_tshirt boolean DEFAULT false
);

-- Création de la table reservations
CREATE TABLE reservations (
    id text PRIMARY KEY,
    name text NOT NULL,
    phone text NOT NULL,
    email text,
    places int NOT NULL,
    amount int NOT NULL,
    status text NOT NULL DEFAULT 'pending',
    created_at text NOT NULL,
    tshirt_size text
);

-- Activation du Row Level Security (RLS)
ALTER TABLE event_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- ⚠️ ATTENTION : Les politiques RLS ci-dessous permettent un accès total (Lecture/Écriture) en accès unauthentified (anonyme). 
-- Cela correspond à la structure actuelle de votre application qui gère l'authentification Admin côté React uniquement avec un mot de passe simple.
-- Pour un projet en production sécurisé, il serait recommandé d'utiliser Supabase Auth et de restreindre UPDATE aux utilisateurs authentifiés.

-- Politiques RLS pour event_config
CREATE POLICY "Allow public read event_config" 
ON event_config FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert event_config" 
ON event_config FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public update event_config" 
ON event_config FOR UPDATE 
USING (true) 
WITH CHECK (true);

-- Politiques RLS pour reservations
CREATE POLICY "Allow public read reservations" 
ON reservations FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert reservations" 
ON reservations FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public update reservations" 
ON reservations FOR UPDATE 
USING (true) 
WITH CHECK (true);

-- Activation des évènements temps réel pour les tables (Abonnements Supabase Realtime)
BEGIN;
  DROP PUBLICATION IF EXISTS supabase_realtime;
  CREATE PUBLICATION supabase_realtime;
COMMIT;
ALTER PUBLICATION supabase_realtime ADD TABLE event_config;
ALTER PUBLICATION supabase_realtime ADD TABLE reservations;

-- Insérer la configuration par défaut 
INSERT INTO event_config (id, title, date, time, lieu, "desc", price, capacity, color)
VALUES (
    1, 
    'Nuit Prestige Abidjan 2025', 
    'Samedi 10 Mai 2025', 
    'À partir de 21h00', 
    'Sofitel Abidjan, Plateau', 
    'Une soirée d''exception dans le cadre prestigieux du Sofitel Abidjan. Musique live, gastronomie raffinée et ambiance de luxe vous attendent.', 
    2000, 
    80, 
    '#B8862A'
);
