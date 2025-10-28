import {Routes,Route} from 'react-router'
import Welcome from './pages/Welcome'
import Reports from './pages/Reports'
import CropForm from './pages/forms/Crops'
import LivestockForm from './pages/forms/Livestock'
import SupplierForm from './pages/forms/Suppliers'
import InventoryForm from './pages/forms/Inventory'
import EquipmentForm from './pages/forms/Equipment'
import SalesForm from './pages/forms/Sales'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Welcome/>}  />
      <Route path="/reports" element={<Reports/>}  />
      <Route path="/forms/crops" element={<CropForm/>}  />
      <Route path="/forms/livestock" element={<LivestockForm/>}  />
      <Route path="/forms/suppliers" element={<SupplierForm/>}  />
      <Route path="/forms/inventory" element={<InventoryForm/>}  />
      <Route path="/forms/equipment" element={<EquipmentForm/>}  />
      <Route path="/forms/sales" element={<SalesForm/>}  />
    </Routes>
  )
}

export default App
