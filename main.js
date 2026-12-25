'use strict';

const explorer = document.querySelector('[data-explorer]');
if (explorer) {
  const controls = explorer.querySelector('.concept-controls');
  const buttons = [...controls.querySelectorAll('button')];

  function selectConcept(selectedButton) {
    for (const button of buttons) {
      const selected = button === selectedButton;
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(selected));
      panel.hidden = !selected;
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectConcept(button));
  }
  selectConcept(buttons[0]);
  controls.hidden = false;
}

const filter = document.querySelector('[data-filter]');
if (filter) {
  const controls = filter.querySelector('.filter-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const tools = [...filter.querySelectorAll('[data-tool]')];
  const status = filter.querySelector('[data-filter-status]');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.category;
      for (const choice of buttons) {
        choice.setAttribute('aria-pressed', String(choice === button));
      }
      for (const tool of tools) {
        tool.hidden = category !== 'all' && tool.dataset.tool !== category;
      }
      status.textContent = category === 'all'
        ? 'Showing all five categories.'
        : `Showing ${button.textContent}.`;
    });
  }
  controls.hidden = false;
}
