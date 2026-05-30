function Todoitem(){
  return <div class="row kg-row">
          <div class="col-4">
            <input type="text" placeholder="Enter a item" />
          </div>
          <div class="col-4">
            <input type="date" placeholder="Enter date" />
          </div>
          <div class="col-2">
            <button type="button" class="btn btn-success kg-button">
              Success
            </button>
          </div>
        </div>
}

export default Todoitem;