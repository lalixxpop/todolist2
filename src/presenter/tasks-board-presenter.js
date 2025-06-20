
import TaskBoardComponent from "../view/task-board-component.js";
import TaskListComponent from "../view/task-list-component.js";

import DeleteButton from "../view/delete-button.js";
import EmptyStubComponent from "../view/empty-stub-component.js";
import { render } from "../framework/render.js";
import { tasksModel } from "../model/task-model.js";
import { Status } from "../const.js";
import TaskItemComponent from "../view/task-item-component.js";

export default class TasksBoardPresenter {
  #boardContainer = null;
  #tasksModel = null;
  #tasksBoardComponent = null;
  #deleteButtonComponent = null;
  constructor({ boardContainer }) {
    this.#boardContainer = boardContainer;
    this.#tasksModel = tasksModel;
    this.#tasksModel.addObserver(this.#handleModelChange.bind(this));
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


  #renderTask(task, container) {
    const taskComponent = new TaskItemComponent({ task });
    render(taskComponent, container);
  }
  
 
  #renderTasksList(status) {
        const taskListComponent = new TaskListComponent(status.label, status.key);
        render(taskListComponent, this.#tasksBoardComponent.element);

        const taskListContainer = taskListComponent.element.querySelector('.task-list');
        if (!taskListContainer) return;

        const tasksForStatus = this.#tasksModel.getTasks().filter(task => task.status === status.key);
        
        if (tasksForStatus.length === 0) {
            this.#renderEmptyStub(taskListContainer);
        } else {
            tasksForStatus.forEach(task => {
                this.#renderTask(task, taskListContainer);
            });
        }

        if (status.key === Status.TRASH.key) {
            this.#renderDeleteButton(taskListComponent, tasksForStatus.length);
        }
    }
  #renderEmptyStub(container) {
    const emptyStub = new EmptyStubComponent();
    render(emptyStub, container);
  }

  
     #renderDeleteButton(containerComponent, taskCount) {
        this.#deleteButtonComponent = new DeleteButton({
            onClick: this.#clearTrash
        });
        
       
        if (taskCount === 0) {
            this.#deleteButtonComponent.disable();
        }
        
        containerComponent.element.append(this.#deleteButtonComponent.element);
    }

    #clearTrash = () => {
        this.#tasksModel.clearTrash();
        
       
        const trashStatus = Status.TRASH;
        this.#renderTasksList(trashStatus);
        
        
        if (this.#deleteButtonComponent) {
            this.#deleteButtonComponent.disable();
        }
    };
  
  #handleModelChange(){
    this.#clearBoard();
    this.#renderBoard();
  }
  #clearBoard(){
    this.#tasksBoardComponent.element.innerHTML='';
  }
  get tasks(){
    return this.#tasksModel.tasks;
  }
  createTask() {
    const taskTitle = document.querySelector('#add-task').value.trim();
    if (!taskTitle) {
        return;
    }

    this.#tasksModel.addTask(taskTitle);
    document.querySelector('#add-task').value = '';
  }

}
