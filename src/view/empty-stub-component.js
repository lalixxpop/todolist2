import { createElement } from "../framework/render.js";

export default class EmptyStubComponent {
  #element = null;

  constructor() {
    this.#element = createElement(`<p class="task-list__empty">Перетащите карточку</p>`);
  }

  getElement() {
    return this.#element;
  }
}
