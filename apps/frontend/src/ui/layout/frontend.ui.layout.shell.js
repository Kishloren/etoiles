import '../layout/frontend.ui.layout.styles.css';
import { frontend_ui_layout_resizer_init } from './frontend.ui.layout.resizer.js';
import { frontend_ui_map_galaxy_init } from '../map/frontend.ui.map.galaxy.js';

document.querySelector('#app').innerHTML = `
  <div class="etoiles-shell">
    <header class="etoiles-header">
      <strong>Etoiles !</strong>
      <button>Parties</button>
      <button>Empire</button>
      <button>Recherche</button>
      <button>Diplomatie</button>
    </header>

    <main class="etoiles-main">
      <section class="etoiles-left">
        <div class="etoiles-panel etoiles-command">
          <h2>Commandes</h2>
          <p>Sélectionnez un système ou une flotte.</p>
        </div>

        <div class="etoiles-resizer-horizontal"></div>

        <div class="etoiles-panel etoiles-messages">
          <h2>Messages</h2>
          <p>Aucun message.</p>
        </div>
      </section>

      <div class="etoiles-resizer-vertical"></div>

      <section class="etoiles-right">
        <div class="etoiles-panel etoiles-map">
          <div class="etoiles-map-header">
            <h2>Carte galactique</h2>

            <div class="etoiles-map-layer-buttons">
              <button class="etoiles-map-layer-button etoiles-map-layer-button-active" data-layer="system-labels">1</button>
              <button class="etoiles-map-layer-button etoiles-map-layer-button-active" data-layer="habitability">2</button>
              <button class="etoiles-map-layer-button etoiles-map-layer-button-active" data-layer="ownership">3</button>
              <button class="etoiles-map-layer-button etoiles-map-layer-button-active" data-layer="ships">4</button>
              <button class="etoiles-map-layer-button etoiles-map-layer-button-active" data-layer="5">5</button>
            </div>
          </div>            
          <div class="etoiles-map-viewport">
                <div class="etoiles-map-inner" id="etoiles-map-inner">
                    <div class="etoiles-map-space" id="etoiles-galaxy-map"> 
                    </div>
                </div>
            </div>        
        </div>

        <div class="etoiles-resizer-horizontal"></div>
        <div class="etoiles-panel etoiles-selection">
          <div class="etoiles-system-summary" id="etoiles-selection-content">
            <h2>Système sélectionné</h2>
            <p>Aucun système sélectionné.</p>
          </div>
        </div>      
      </section>
    </main>

    <footer class="etoiles-footer">
      Tour 0 · Serveur localhost:9370 · Statut : prêt
    </footer>
  </div>
`;

frontend_ui_layout_resizer_init();
frontend_ui_map_galaxy_init();
frontend_ui_layout_set_initial_split();

function frontend_ui_layout_set_initial_split() {
  const main = document.querySelector('.etoiles-main');

  if (!main) return;

  const width = main.clientWidth;

  const left = Math.floor(width / 2);

  main.style.gridTemplateColumns = `${left}px 5px 1fr`;
}