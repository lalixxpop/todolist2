
import { AbstractComponent } from "../framework/view/abstract-component.js";

export default class DeleteButton extends AbstractComponent {
   #onClick = null;
   #isDisabled = false;

    constructor({ onClick }) {
        super();
        this.#onClick = onClick;
        this.element.addEventListener('click', this.#clickHandler);
    }
  get template() {
  
  return `
            <button class="clear-trash-button" 
                    ${this.#isDisabled ? 'disabled' : ''}>
                ✕ Очистить
            </button>
        `;

  }
  enable() {
        this.#isDisabled = false;
        this.element.disabled = false;
        this.element.classList.remove('disabled');
    }
  disable() {
        
        this.#isDisabled = true;
        this.element.disabled = true;
        this.element.classList.add('disabled');
    }

    #clickHandler = (evt) => {
        evt.preventDefault();
        if (!this.#isDisabled) {
            this.#onClick();
        }
    };
}