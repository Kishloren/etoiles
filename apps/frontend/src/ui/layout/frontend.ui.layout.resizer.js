export function frontend_ui_layout_resizer_init() {
  const shell = document.querySelector('.etoiles-main');
  const leftColumn = document.querySelector('.etoiles-left');
  const rightColumn = document.querySelector('.etoiles-right');

  const verticalResizer = document.querySelector('.etoiles-resizer-vertical');

  const leftHorizontalResizer = leftColumn.querySelector('.etoiles-resizer-horizontal');
  const rightHorizontalResizer = rightColumn.querySelector('.etoiles-resizer-horizontal');

  frontend_ui_layout_resizer_bind_vertical(shell, verticalResizer);
  frontend_ui_layout_resizer_bind_horizontal(leftColumn, leftHorizontalResizer);
  frontend_ui_layout_resizer_bind_horizontal(rightColumn, rightHorizontalResizer);
}

function frontend_ui_layout_resizer_bind_vertical(shell, resizer) {
  let isDragging = false;

  resizer.addEventListener('mousedown', () => {
    isDragging = true;
    document.body.classList.add('etoiles-resizing');
  });

  window.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    const rect = shell.getBoundingClientRect();
    const leftWidth = event.clientX - rect.left;

    const minLeft = 220;
    const maxLeft = rect.width - 400;

    const clampedLeftWidth = Math.max(minLeft, Math.min(maxLeft, leftWidth));

    shell.style.gridTemplateColumns = `${clampedLeftWidth}px 5px 1fr`;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    document.body.classList.remove('etoiles-resizing');
  });
}

function frontend_ui_layout_resizer_bind_horizontal(container, resizer) {
  let isDragging = false;

  resizer.addEventListener('mousedown', () => {
    isDragging = true;
    document.body.classList.add('etoiles-resizing');
  });

  window.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    const rect = container.getBoundingClientRect();
    const topHeight = event.clientY - rect.top;

    const minTop = 120;
    const minBottom = 100;
    const maxTop = rect.height - minBottom;

    const clampedTopHeight = Math.max(minTop, Math.min(maxTop, topHeight));

    container.style.gridTemplateRows = `${clampedTopHeight}px 5px 1fr`;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    document.body.classList.remove('etoiles-resizing');
  });
}