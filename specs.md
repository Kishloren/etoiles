# ETOILES ! — Spécifications actuelles

---

## 1. Vision générale

1.1 Jeu multijoueur 4X tour par tour en navigateur  
1.2 Inspiré de Stars! (1995)  
1.3 Univers spatial 2D  
1.4 Graphismes simples, lisibilité prioritaire  

---

## 2. Gameplay

### 2.1 Boucle de jeu

2.1.1 Exploration  
2.1.2 Exploitation  
2.1.3 Expansion  
2.1.4 Conflit  

---

### 2.2 Déplacements

2.2.1 Déplacement libre dans l’espace  
2.2.2 Destination possible :
- système
- coordonnées
- vaisseau (tracking dynamique)

2.2.3 Mouvement en plusieurs tours  
2.2.4 Position recalculée à chaque tour  

---

### 2.3 Systèmes

2.3.1 Chaque système possède :
- coordonnées fixes (connues de tous)
- nom
- caractéristiques physiques
- ressources
- état économique

2.3.2 Bâtiments possibles :
- mines
- usines
- base spatiale
- stargate
- mass-driver

2.3.3 Production :
- file d’attente par système
- templates configurables

---

### 2.3.4 Population et économie

2.3.4.1 Données portées par `systems` :
- population
- mines
- usines
- infrastructures

2.3.4.2 Population nécessaire à la production  

---

### 2.3.5 Génération des systèmes

2.3.5.1 Distribution normale  
2.3.5.2 Bornes :
- Gravité : 0 → 2g
- Température : -100 → 100°C
- Radiation : 0 → 100 mRad

2.3.5.3 Marge de 5% sur les coordonnées  
→ évite les systèmes collés aux bords  

---

### 2.4 Habitabilité

2.4.1 Trois critères :
- Gravité
- Température
- Radiation  

2.4.2 Une planète est habitable si :
→ toutes les valeurs sont dans la plage de la race  

2.4.3 Habitabilité négative :
→ perte de population  

2.4.4 Centre de la plage = croissance optimale  

---

### 2.5 Ressources

2.5.1 Trois ressources :
- Ironium
- Boranium
- Germanium  

2.5.2 Deux notions :
- stock (0 → 5000 kT)
- concentration (0 → 100%)

---

### 2.6 Races

2.6.1 Définies par :
- plages d’habitabilité
- bonus (à définir)
- couleur (rrggbb)

2.6.2 Stockées dans `games_players`

---

### 2.7 Recherche

Domaines :
- moteurs
- radars
- armes
- blindage
- cloaking
- blueprints

---

### 2.8 Diplomatie

3 états :
- alliance
- neutralité
- guerre  

---

## 3. Vision / Connaissance

### 3.1 Règles

3.1.1 Tous les systèmes sont visibles (position uniquement)  

3.1.2 Informations détaillées :
- nécessitent présence ou radar  

3.1.3 Données périmées :
- associées à un timestamp  

---

### 3.2 Modélisation

Table : games_players_known_objects

Contient :
- object_type
- object_id
- last_seen_turn
- is_current
- knowledge_state (JSONB)

3.2.1 `knowledge_state` :
→ snapshot des infos connues  
→ PAS de coordonnées  

---

## 4. Vaisseaux

### 4.1 Structure

Un vaisseau possède :
- position (orbite OU coordonnées)
- propriétaire
- vitesse
- destination

---

### 4.2 Blueprints

Table :blueprints

Contient :
- name
- cargo_capacity
- max_speed
- fuel_capacity  

---

### 4.3 Ships

Table :ships

Contient :
- blueprint_id
- owner_player_id
- orbiting_system_id
- position
- destination

---

## 5. UI

### 5.1 Layout

5.1.1 4 zones :
- colonne gauche (commandes + messages)
- colonne droite (carte + panel)
- header
- footer  

5.1.2 Split vertical centré au chargement  

---

### 5.2 Carte

5.2.1 Zoom :
- affecte uniquement les distances
- pas la taille des objets  

5.2.2 Drag :
- déplacement à la souris  

5.2.3 Zoom centré sur la souris  

---

### 5.3 Layers

Boutons :

1. Noms systèmes  
2. Habitabilité  
3. Propriété  
4. Vaisseaux  
5. (réservé)

---

### 5.4 Affichage systèmes

Toujours visibles :
- cercle simple  

---

### 5.5 Habitabilité

Overlay :
- vert = habitable
- jaune = terraformable
- rouge = non viable  

---

### 5.6 Propriété

Affichage :
- drapeau
- couleur du joueur  

---

### 5.7 Vaisseaux

En orbite :
- cercle blanc (rayon 12)
- point en haut
- un seul symbole par système  

---

## 6. Panel système

### 6.1 Fonction

Affiche uniquement les systèmes  

---

### 6.2 Structure

6.2.1 Header :
- nom
- value %
- population
- statut rapport  

---

### 6.2.2 Habitabilité

3 barres :
- couleur = critère
- zone = plage habitable
- croix = centre optimal
- losange = valeur planète  

---

### 6.2.3 Ressources

3 barres :
- stock (0 → 5000 kT)
- losange = concentration  

---

### 6.2.4 Graduation

- uniquement sur ressources  
- 5 segments de 1000 kT  
- labels en dessous  

---

### 6.3 Contraintes UI

- 6 barres de même largeur  
- alignement parfait  
- séparation visuelle entre groupes  

---

## 7. Infrastructure

### 7.1 Backend

- Node.js + Express  
- PostgreSQL  

---

### 7.2 Frontend

- JavaScript  
- rendu DOM  

---

### 7.3 Serveur

- Ubuntu  
- Nginx  

---

### 7.4 Multi-parties

- plusieurs parties par joueur  

---

## 8. Points forts

8.1 Modèle de connaissance robuste  
8.2 UI orientée décision  
8.3 Architecture scalable  
8.4 Séparation claire :
- données globales
- données par joueur  

---

## 9. Points à creuser

9.1 Terraforming  
9.2 Valeur % planète  
9.3 Vaisseaux en déplacement  
9.4 Combat  
9.5 Radar / fog of war avancé  
9.6 Performance (grand nombre d’objets)  

---