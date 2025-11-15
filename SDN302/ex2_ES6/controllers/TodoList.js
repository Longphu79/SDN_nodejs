class TodoList{

    constructor(){
        this.items = [];
    }

    addItem(item){
        this.items.push(item);
    }

    getItemTiltes(){
        return this.items.map(item => item.tilte);
    }

    displayItemWithStatus(){
        this.items.forEach((item, index) => {
            console.log(`${index + 1}. [${item.completed ? 'X' : ' '}] ${item.tilte}`);
        });
    }

        completeItem(index){
            if(index >= 0 && index < this.item.length){
                return this.item[index].complete();
                
            }
        }
}
export default TodoList;
