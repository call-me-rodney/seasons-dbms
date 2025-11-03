import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface SalesPayload {
  item: number
  quantitySold: number
  saleDate: Date
  totalPrice: number
  payementMethod: string
}

const Sales = () => {
  const [payload, setPayload] = useState<SalesPayload>({
    item: 0,
    quantitySold: 0,
    saleDate: new Date(),
    totalPrice: 0,
    payementMethod: '',
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const body = {
        item: payload.item,
        quantitySold: payload.quantitySold,
        saleDate: payload.saleDate.toISOString().slice(0, 10),
        totalPrice: payload.totalPrice,
        payementMethod: payload.payementMethod,
      }

      const response = await axios.post('http://localhost:8000/api/sales/create/', body)
      if (response.status >= 200 && response.status < 300) {
        toast.success('Sale recorded successfully!')
        // Reset form
        setPayload({
          item: 0,
          quantitySold: 0,
          saleDate: new Date(),
          totalPrice: 0,
          payementMethod: '',
        })
      } else {
        toast.error('Failed to record sale.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to record sale.')
      console.error('Error recording sale:', error)
    }
  }

  return (
    <>
      <h1>Sales Form</h1>
      <hr />

      <form onSubmit={handleSubmit}>
        
        <label>Item (Inventory ID)</label>
        <input type="number" value={payload.item} onChange={(e) => setPayload({ ...payload, item: Number(e.target.value) })} required />

        <label>Quantity Sold</label>
        <input type="number" step="any" value={payload.quantitySold} onChange={(e) => setPayload({ ...payload, quantitySold: Number(e.target.value) })} required />

        <label>Sale Date</label>
        <input type="date" value={payload.saleDate.toISOString().slice(0, 10)} onChange={(e) => setPayload({ ...payload, saleDate: new Date(e.target.value) })} required />

        <label>Total Price</label>
        <input type="number" step="any" value={payload.totalPrice} onChange={(e) => setPayload({ ...payload, totalPrice: Number(e.target.value) })} required />

        <label>Payment Method</label>
        <input type="text" value={payload.payementMethod} onChange={(e) => setPayload({ ...payload, payementMethod: e.target.value })} required />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Sales