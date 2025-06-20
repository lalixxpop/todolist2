
import { AbstractComponent } from "../framework/view/abstract-component.js";




export default class TaskItemComponent extends AbstractComponent {
  #task;
  
  constructor({ task }) {
    super();
    this.#task = task;
    
  }

  get template() {
  
  return `
      <li class="task-item task--${this.#task.status}">
        <div class="task__content">
          <p class="task__view">${this.#task.title}</p>
        </div>
        <button aria-label="Изменить" class="task__edit" type="button">&nbsp;</button>
      </li>
    `;
    
  }
 
}
