import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface EquipmentPayload {
  equipmentName: string
  serialNumber: string
  purchaseDate: Date
  purchasePrice: number
  status: 'operational' | 'under_maintenance' | 'out_of_service'
  supplier: number
}

const Equipment = () => {
  const [payload, setPayload] = useState<EquipmentPayload>({
    equipmentName: '',
    serialNumber: '',
    purchaseDate: new Date(),
    purchasePrice: 0,
    status: 'operational',
    supplier: 0,
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const body = {
        equipmentName: payload.equipmentName,
        serialNumber: payload.serialNumber,
        purchaseDate: payload.purchaseDate.toISOString().slice(0, 10),
        purchasePrice: payload.purchasePrice,
        status: payload.status,
        supplier: payload.supplier || null,
      }

      const response = await axios.post('http://localhost:8000/api/equipment/create/', body)

      if (response.status >= 200 && response.status < 300) {
        toast.success('Equipment submitted successfully!')
        // Reset form
        setPayload({
          equipmentName: '',
          serialNumber: '',
          purchaseDate: new Date(),
          purchasePrice: 0,
          status: 'operational',
          supplier: 0,
        })
      } else {
        toast.error('Failed to submit equipment.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to submit equipment.')
      console.error('Error submitting equipment:', error)
    }
  }

  return (
    <>
      <h1>Equipment Form</h1>
      <hr />

      <form onSubmit={handleSubmit}>

        <label htmlFor="equipment-name">Equipment Name</label>
        <input
          type="text"
          value={payload.equipmentName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, equipmentName: e.target.value })}
          required
        />

        <label htmlFor="serial-number">Serial Number</label>
        <input
          type="text"
          value={payload.serialNumber}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, serialNumber: e.target.value })}
          required
        />

        <label htmlFor="purchase-date">Purchase Date</label>
        <input
          type="date"
          value={payload.purchaseDate.toISOString().slice(0, 10)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, purchaseDate: new Date(e.target.value) })}
          required
        />

        <label htmlFor="purchase-price">Purchase Price</label>
        <input
          type="number"
          step="any"
          value={payload.purchasePrice}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, purchasePrice: Number(e.target.value) })}
          required
        />

        <label htmlFor="status">Status</label>
        <select className='inputField' value={payload.status} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPayload({ ...payload, status: e.target.value as EquipmentPayload['status'] })}>
          <option value="operational">Operational</option>
          <option value="under_maintenance">Under Maintenance</option>
          <option value="out_of_service">Out of Service</option>
        </select>

        <label htmlFor="supplier">Supplier (ID)</label>
        <input
          type="number"
          value={payload.supplier}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, supplier: Number(e.target.value) })}
        />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Equipment