// import { createElement } from "../framework/render.js";

// function createTaskComponentTemplate(task) {
//   const { title, status } = task;
//   return `
//     <li class="task-item task--${status}">
//       <div class="task__content">
//         <p class="task__view">${title}</p>
//       </div>
//       <button aria-label="Изменить" class="task__edit" type="button">&nbsp;</button>
//     </li>
//   `;
// }

// export default class TaskItemComponent {
//   constructor({ task }) {
//     this.task = task;
//   }

//   getTemplate() {
//     return createTaskComponentTemplate(this.task);
//   }

//   getElement() {
//     if (!this.element) {
//       this.element = createElement(this.getTemplate());
//     }
//     return this.element;
//   }

//   removeElement() {
//     this.element = null;
//   }
// // }
import { AbstractComponent } from "../framework/view/abstract-component.js";

// function createTaskComponentTemplate(task) {
//   const { title, status } = task;
//   return `
//     <li class="task-item task--${status.label}">
//       <div class="task__content">
//         <p class="task__view">${task.title}</p>
//       </div>
//       <button aria-label="Изменить" class="task__edit" type="button">&nbsp;</button>
//     </li>
//   `;
// }

export default class TaskItemComponent extends AbstractComponent {
  #task;

  constructor({ task }) {
    super();
    this.#task = task;
  }

  get template() {
  //   return `
  //   <li class="task-item task--${this.#task.status}">
  //     <div class="task__content">
  //       <p class="task__view">${this.#task.title}</p>  
  //     </div>
  //   </li>
  // `;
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
//  createTaskComponentTemplate(this.#task);