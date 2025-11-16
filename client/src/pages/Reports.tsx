import { NavLink, Link } from "react-router"
import Sales from './reports/Sales'

const Reports = () => {

  return (
    <>
      <Link to="/"><button>Back</button></Link>
      
      <div className="top-navbar">
        <nav>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')} ><b>Forms</b></NavLink>
          <NavLink to="/reports" className={({ isActive }) => (isActive ? 'active' : '')} ><b>Reports</b></NavLink>
        </nav>
      </div>

      <h1>Reports</h1>
      <p>Use shadcn/ui components here, i.e.</p>

      <div className="report-navbar">
        <nav>
          <h3>Sales</h3>
          <h3>Expenditure</h3>
          <h3>Gross income</h3>
          <h3>Net income</h3>
        </nav>
      </div>

      <Sales />
    </>
  )
}

export default Reports