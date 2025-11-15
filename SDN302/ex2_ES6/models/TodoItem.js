class TodoItem {
    constructor(tilte){
        this.tilte = tilte;
        this.completed = false;
    }

    complete(){
        this.completed = true;
    }
}
export default TodoItem;