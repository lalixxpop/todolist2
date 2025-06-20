// import { createElement } from "../framework/render.js";

// function createTaskListComponentTemplate(title, className) {
//   const isTrash = className === "trash";
//   return `
//     <li class="task-column ${className}">
//       <span class="task-title">${title}</span>
//       <ul class="task-list"></ul> 
//     </li>
//   `;
// }

// export default class TaskListComponent {
//   constructor(title, className) {
//     this.title = title;
//     this.className = className;
//   }

//   getTemplate() {
//     return createTaskListComponentTemplate(this.title, this.className);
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
// }
import { AbstractComponent } from "../framework/view/abstract-component.js";

// function createTaskListComponentTemplate(title, className) {
//   return `
//     <li class="task-column ${className}">
//       <span class="task-title">${task.title}</span>
//       <ul class="task-list"></ul> 
//     </li>
//   `;
// }


export default class TaskListComponent extends AbstractComponent {
  #title;
  #className;

  constructor(title, className) {
    super();
    this.#title = title;
    this.#className = className;
  }

  get template() {
    // return createTaskListComponentTemplate(this.#title, this.#className);
    return `
    <li class="task-column ${this.#className}">
      <span class="task-title">${this.#title}</span>
      <ul class="task-list"></ul> 
    </li>
  `;
  //  return `
  //       <div class="task-column ${this.#className}">
  //           <div class="column-header">
  //               <span class="task-title">${this.#title}</span>
  //           </div>
  //           <div class="tasks-container"></div>
  //           <div class="clear-button-container"></div> <!-- Контейнер для кнопки -->
  //       </div>
  //   `;
  }
  
}
