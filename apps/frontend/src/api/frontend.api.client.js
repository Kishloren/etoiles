export async function frontend_api_client_fetch_systems(game_id) {
  const response = await fetch(
    `http://localhost:9370/systems/game/${game_id}`
  );

  return response.json();
}