import TodoList from './controllers/TodoList.js';
import TodoItem from './models/TodoItem.js';

import readline from 'readline';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const todoList = new TodoList();
const ask = (q) => new Promise(r => rl.question(q, r));

async function addNewItem() {
  const title = await ask("Enter the title of the new todo item: ");
  const item = new TodoItem(title);
  todoList.addItem(item);
  console.log("Added new item successfully.\n");
}

async function markItemCompleted() {
  const index = await ask("Enter the index of the item you wish to mark as completed: ");
  const i = parseInt(index, 10) - 1;
  if (i >= 0 && i < todoList.items.length) {
    todoList.completeItem(i);
    console.log("Item marked as completed successfully.\n");
  } else {
    console.log("Invalid item index.\n");
  }
}

async function main() {
  let running = true;
  while (running) {
    console.log("1. Add a new todo item");
    console.log("2. Display all todo items with their status");
    console.log("3. Mark an item as completed");
    console.log("4. Exit");
    const choice = await ask("Choose an action: ");
    switch (choice) {
      case '1': await addNewItem(); break;
      case '2': todoList.displayItemsWithStatus(); break;
      case '3': await markItemCompleted(); break;
      case '4': running = false; console.log("Exiting..."); break;
      default: console.log("Invalid choice, please try again.\n");
    }
  }
  rl.close();
}
main().catch(console.error);
