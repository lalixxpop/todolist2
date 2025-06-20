import { AbstractComponent } from "../framework/view/abstract-component.js";
export default class FormAddTaskComponent extends AbstractComponent {
  #handleClick = null;

  constructor({ onClick }) {
    super();
    this.#handleClick = onClick;
      if (!this.element) {
      console.error("Элемент компонента не создан!");
      return;
    }
    this.element.addEventListener('submit', this.#clickHandler);
  }

  get template() {
    // return createFormAddTaskComponentTemplate();
    //  return `
    //   <div class="task-wrapper">
    //     <p>Новая задача</p>
    //     <input type="text" id="add-task" placeholder="Название задачи...">
    //     <button class="add-new-task-button">+ Добавить</button>
    //   </div>
    // `;
    return `
      <form class="add-task-form">
        <input type="text" id="add-task" placeholder="Название задачи..." required>
        <button type="submit">+ Добавить</button>
      </form>
    `;
  }

  #clickHandler = (evt) => {
    evt.preventDefault();
    this.#handleClick();
  };
}