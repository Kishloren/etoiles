-- TABLE GAMES
CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- TABLE PLAYERS
CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id),
    name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- TABLE SYSTEMS
CREATE TABLE systems (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id),
    name TEXT,
    x FLOAT,
    y FLOAT,
    gravity FLOAT,
    temperature FLOAT,
    radiation FLOAT,
    created_at TIMESTAMP DEFAULT NOW()
);