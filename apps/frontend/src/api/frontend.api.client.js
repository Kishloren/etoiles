export async function frontend_api_client_fetch_systems(game_id) {
  const response = await fetch(
    `http://localhost:9370/systems/game/${game_id}`
  );

  return response.json();
}

export async function frontend_api_client_fetch_known_systems(game_id, player_id) {
  const response = await fetch(
    `http://localhost:9370/known/games/${game_id}/players/${player_id}/systems`
  );

  return response.json();
}

export async function frontend_api_client_fetch_ships(game_id) {
  const response = await fetch(
    `http://localhost:9370/ships/game/${game_id}`
  );

  return response.json();
}