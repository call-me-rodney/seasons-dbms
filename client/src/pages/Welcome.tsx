import {NavLink,Link} from 'react-router'

const Welcome = () => {
  return (
    <>
      <div>
        <nav>
          <NavLink to="/"><b>Forms</b></NavLink>
          <NavLink to="/reports"><b>Reports</b></NavLink>
        </nav>
      </div>
      <div className="header">
        <h1>WELCOME</h1>
        <p>select your department</p>
      </div>
      <div className="button-group">
        <Link to="/forms/crops"><button>Crops</button></Link>
        <Link to="/forms/livestock"><button>Livestock</button></Link>
        <Link to="/forms/suppliers"><button>Suppliers</button></Link>
        <Link to="/forms/inventory"><button>Inventory</button></Link>
        <Link to="/forms/equipment"><button>Equipment</button></Link>
        <Link to="/forms/sales"><button>Sales</button></Link>
      </div>
    </>
  )
}

export default Welcome