// import TaskBoardComponent from "../view/task-board-component.js";
// import TaskListComponent from "../view/task-list-component.js";
// import TaskItemComponent from "../view/task-item-component.js";
// import DeleteButton from "../view/delete-button.js";
// import { render } from "../framework/render.js";
// import { tasksModel } from "../model/task-model.js";
// import { Status } from "../const.js";

// export default class TasksBoardPresenter {
//   constructor({ boardContainer }) {
//     this.boardContainer = boardContainer;
//     this.tasksModel = tasksModel;
//   }

//   init() {
//     const taskBoardComponent = new TaskBoardComponent();
//     render(taskBoardComponent, this.boardContainer);

//     const allTasks = this.tasksModel.getTasks();

//     Object.values(Status).forEach(({ key, label }) => {
//       const tasksInStatus = allTasks.filter((task) => task.status === key);
//       const taskListComponent = new TaskListComponent(label, key);
//       render(
//         taskListComponent,
//         taskBoardComponent.getElement().querySelector(".task-list")
//       );

//       const taskListContainer = taskListComponent
//         .getElement()
//         .querySelector(".task-list");

//       tasksInStatus.forEach((task) => {
//         const taskItemComponent = new TaskItemComponent({ task });
//         render(taskItemComponent, taskListContainer);
//       });

//       if (key === Status.TRASH.key) {
//         render(new DeleteButton(), taskListComponent.getElement());
//       }
//     });
//   }
// }
import TaskBoardComponent from "../view/task-board-component.js";
import TaskListComponent from "../view/task-list-component.js";
import TaskItemComponent from "../view/task-item-component.js";
import DeleteButton from "../view/delete-button.js";
import EmptyStubComponent from "../view/empty-stub-component.js";
import { render } from "../framework/render.js";
import { tasksModel } from "../model/task-model.js";
import { Status } from "../const.js";

export default class TasksBoardPresenter {
  #boardContainer = null;
  #tasksModel = null;
  #tasksBoardComponent = null;

  constructor({ boardContainer }) {
    this.#boardContainer = boardContainer;
    this.#tasksModel = tasksModel;
  }
  

  init() {
    this.#tasksBoardComponent = new TaskBoardComponent();
    this.#renderBoard();
  }
  

  #renderBoard() {
    render(this.#tasksBoardComponent, this.#boardContainer);

    Object.values(Status).forEach((status) => {
      this.#renderTasksList(status);
    });
  }

  // #renderTasksList(status) {
  //   const taskListComponent = new TaskListComponent({
  //     status: status.key,
  //     label: status.label
  //   });

  //   render(taskListComponent, this.#tasksBoardComponent.element);

    
  //   const taskListContainer = taskListComponent.element.querySelector('.task-list');
  //    if (!taskListContainer) {
  //   console.error('Task list container not found');
  //   return;
  //   }
  //   const tasksForStatus = this.#tasksModel.getTasks().filter((task) => task.status === status.key);
  //   if (tasksForStatus.length === 0) {
  //     this.#renderEmptyStub(taskListContainer);
  //   } else {
  //     tasksForStatus.forEach((task) => {
  //       this.#renderTask(task, taskListContainer);
  //     });
  //   }

  //   if (status.key === Status.TRASH.key) {
  //     this.#renderDeleteButton(taskListComponent);
  //   }
  // }
  // #renderTasksList(status) {
  //   const taskListComponent = new TaskListComponent(status.label, status.key);

  //   render(taskListComponent, this.#tasksBoardComponent.element);

  //   const taskListContainer = taskListComponent.element.querySelector('.task-list');
  //   if (!taskListContainer) {
  //     console.error('Task list container not found');
  //     return;
  //   }

  //   const tasksForStatus = this.#tasksModel.getTasks().filter((task) => task.status === status.key);
    
  //   if (tasksForStatus.length === 0) {
  //     this.#renderEmptyStub(taskListContainer);
  //   } else {
  //     tasksForStatus.forEach((task) => {
  //       this.#renderTask(task, taskListContainer);
  //     });
  //   }

  //   if (status.key === Status.TRASH.key) {
  //     this.#renderDeleteButton(taskListComponent);
  //   }
  // }
  #renderTasksList(status) {
  const taskListComponent = new TaskListComponent(status.label, status.key);
  render(taskListComponent, this.#tasksBoardComponent.element);

  const taskListContainer = taskListComponent.element.querySelector('.task-list');
  if (!taskListContainer) return;

  const tasksForStatus = this.#tasksModel.getTasks()
    .filter(task => task.status === status.key)
    .sort((a, b) => a.title.localeCompare(b.title)); // Сортировка по алфавиту

  if (tasksForStatus.length === 0) {
    this.#renderEmptyStub(taskListContainer);
  } else {
    tasksForStatus.forEach(task => {
      this.#renderTask(task, taskListContainer);
    });
  }

  if (status.key === Status.TRASH.key) {
    this.#renderDeleteButton(taskListComponent);
  }
}

  #renderTask(task, container) {
    const taskComponent = new TaskItemComponent({ task });
    render(taskComponent, container);
  }

  #renderEmptyStub(container) {
    const emptyStub = new EmptyStubComponent();
    render(emptyStub, container);
  }

  #renderDeleteButton(containerComponent) {
    const deleteButton = new DeleteButton();
    
    render(deleteButton, containerComponent.element);
  }
}
// const taskListContainer = taskListComponent.getElement().querySelector('.task-list');
    // const tasksForStatus = this.#tasksModel.tasks.filter((task) => task.status === status.key);
// render(deleteButton, containerComponent.getElement());