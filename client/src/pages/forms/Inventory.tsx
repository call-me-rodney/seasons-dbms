import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface InventoryPayload {
  itemName: string
  itemType: 'crop_produce' | 'livestock_produce'
  quantity: number
  units: string
  pricePerUnit: number
  expiryDate: Date
  cropid: number | null
  livestockid: number | null
}

const Inventory = () => {
  const [payload, setPayload] = useState<InventoryPayload>({
    itemName: '',
    itemType: 'crop_produce',
    quantity: 0,
    units: '',
    pricePerUnit: 0,
    expiryDate: new Date(),
    cropid: null,
    livestockid: null,
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const body = {
        itemName: payload.itemName,
        itemType: payload.itemType,
        quantity: payload.quantity,
        units: payload.units,
        pricePerUnit: payload.pricePerUnit,
        expiryDate: payload.expiryDate.toISOString().slice(0, 10),
        cropid: payload.cropid,
        livestockid: payload.livestockid,
      }

      const response = await axios.post('http://localhost:8000/api/inventory/create/', body)
      if (response.status >= 200 && response.status < 300) {
        toast.success('Inventory item submitted successfully!')
        // Reset form
        setPayload({
          itemName: '',
          itemType: 'crop_produce',
          quantity: 0,
          units: '',
          pricePerUnit: 0,
          expiryDate: new Date(),
          cropid: null,
          livestockid: null,
        })
      } else {
        toast.error('Failed to submit inventory item.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to submit inventory item.')
      console.error('Error submitting inventory item:', error)
    }
  }

  return (
    <>
      <h1>Inventory Form</h1>
      <hr />

      <form onSubmit={handleSubmit}>

        <label>Item Name</label>
        <input type="text" value={payload.itemName} onChange={(e) => setPayload({ ...payload, itemName: e.target.value })} required />

        <label>Item Type</label>
        <select className='inputField' value={payload.itemType} onChange={(e) => setPayload({ ...payload, itemType: e.target.value as InventoryPayload['itemType'] })}>
          <option value="crop_produce">Crop Produce</option>
          <option value="livestock_produce">Livestock Produce</option>
        </select>

        <label>Quantity</label>
        <input type="number" step="any" value={payload.quantity} onChange={(e) => setPayload({ ...payload, quantity: Number(e.target.value) })} required />

        <label>Units</label>
        <input type="text" value={payload.units} onChange={(e) => setPayload({ ...payload, units: e.target.value })} required />

        <label>Price Per Unit</label>
        <input type="number" step="any" value={payload.pricePerUnit} onChange={(e) => setPayload({ ...payload, pricePerUnit: Number(e.target.value) })} required />

        <label>Expiry Date</label>
        <input type="date" value={payload.expiryDate.toISOString().slice(0, 10)} onChange={(e) => setPayload({ ...payload, expiryDate: new Date(e.target.value) })} required />

        <label>Crop ID (optional)</label>
        <input type="number" value={payload.cropid ?? ''} onChange={(e) => setPayload({ ...payload, cropid: e.target.value ? Number(e.target.value) : null })} />

        <label>Livestock ID (optional)</label>
        <input type="number" value={payload.livestockid ?? ''} onChange={(e) => setPayload({ ...payload, livestockid: e.target.value ? Number(e.target.value) : null })} />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Inventory