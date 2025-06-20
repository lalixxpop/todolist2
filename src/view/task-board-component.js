// import { createElement } from "../framework/render.js";

// function createTaskBoardComponentTemplate() {
//   return `
//     <div class="task-section">
//       <ul class="task-list"></ul>
//     </div>
//   `;
// }

// export default class TaskBoardComponent {
//   getTemplate() {
//     return createTaskBoardComponentTemplate();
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

function createTaskBoardComponentTemplate() {
  return `
    <div class="task-section">
      <ul class="task-list"></ul>
    </div>
  `;
}

export default class TaskBoardComponent extends AbstractComponent {
  // get template() {
  //   return createTaskBoardComponentTemplate();
  // }
  get template() {
  // return `
  //   <div class="task-board">
      
  //   </div>
  // `;
  return `<div class="task-board"></div>`;
}
}