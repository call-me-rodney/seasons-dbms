import { NavLink, Link } from "react-router"
import { useState } from "react"
import Sales from './reports/Sales'
import Expenses from './reports/Expenses'
import GrossIncome from './reports/GrossIncome'
import NetIncome from './reports/NetIncome'

const Reports = () => {
  const [activeTab, setActiveTab] = useState('sales')

  const renderReport = () => {
    switch (activeTab) {
      case 'sales':
        return <Sales />
      case 'expenditure':
        return <Expenditure />
      case 'gross-income':
        return <GrossIncome />
      case 'net-income':
        return <NetIncome />
      default:
        return <Sales />
    }
  }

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
          <h3 
            className={activeTab === 'sales' ? 'active' : ''} 
            onClick={() => setActiveTab('sales')}
          >
            Sales
          </h3>
          <h3 
            className={activeTab === 'expenditure' ? 'active' : ''} 
            onClick={() => setActiveTab('expenditure')}
          >
            Expenditure
          </h3>
          <h3 
            className={activeTab === 'gross-income' ? 'active' : ''} 
            onClick={() => setActiveTab('gross-income')}
          >
            Gross income
          </h3>
          <h3 
            className={activeTab === 'net-income' ? 'active' : ''} 
            onClick={() => setActiveTab('net-income')}
          >
            Net income
          </h3>
        </nav>
      </div>
      
      {renderReport()}
    </>
  )
}

export default Reports