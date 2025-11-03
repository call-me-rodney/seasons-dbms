import { Link } from "react-router"

const Reports = () => {

  return (
    <>
      <Link to="/"><button>Back</button></Link>
      
      <h1>Reports</h1>
      <p>Use shadcn/ui components here, i.e.</p>

      <div className="report">
        <h3>Weekly Sales and Expenditure</h3>
        <p>Set line graph here</p>
      </div>

      <div className="report">
        <h3>Sales volume by product item</h3>
        <p>Set table here</p>
      </div>

      <div className="report">
        <h3>Weekly Losses</h3>
        <p>Set pie chart here</p>
      </div>

      <div className="report">
        <h3>Gross Income</h3>
        <p>Set table here</p>
      </div>

      <div className="report">
        <h3>Net Income</h3>
        <p>Set table here</p>
      </div>
    </>
  )
}

export default Reports