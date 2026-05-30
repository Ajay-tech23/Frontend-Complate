import { FaDeleteLeft } from "react-icons/fa6"

function Todoadd({itemname,itemdate}) {
 return <div class="row kg-row">
          <div class="col-4">
            {itemname}
          </div>
          <div class="col-4">
            {itemdate}
          </div>
          <div class="col-2">
            <button type="button" class="btn btn-danger kg-button">
              <FaDeleteLeft />
            </button>
          </div>
        </div>
}

export default Todoadd