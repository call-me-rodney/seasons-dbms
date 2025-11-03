import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface SupplierPayload {
  supplierName: string
  phoneContact: string
  emailContact: string
  address: string
  specialty: string
}

const Suppliers = () => {
  const [payload, setPayload] = useState<SupplierPayload>({
    supplierName: '',
    phoneContact: '',
    emailContact: '',
    address: '',
    specialty: '',
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const body = {
        supplierName: payload.supplierName,
        phoneContact: payload.phoneContact,
        emailContact: payload.emailContact,
        address: payload.address,
        specialty: payload.specialty,
      }

      const response = await axios.post('http://localhost:8000/api/supplier/create/', body)
      if (response.status >= 200 && response.status < 300) {
        toast.success('Supplier submitted successfully!')
        // Reset form
        setPayload({
          supplierName: '',
          phoneContact: '',
          emailContact: '',
          address: '',
          specialty: '',
        })
      } else {
        toast.error('Failed to submit supplier.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to submit supplier.')
      console.error('Error submitting supplier:', error)
    }
  }

  return (
    <>
      <h1>Supplier Form</h1>
      <hr />

      <form onSubmit={handleSubmit}>
        
        <label>Supplier Name</label>
        <input type="text" value={payload.supplierName} onChange={(e) => setPayload({ ...payload, supplierName: e.target.value })} required />

        <label>Phone Contact</label>
        <input type="text" value={payload.phoneContact} onChange={(e) => setPayload({ ...payload, phoneContact: e.target.value })} required />

        <label>Email Contact</label>
        <input type="email" value={payload.emailContact} onChange={(e) => setPayload({ ...payload, emailContact: e.target.value })} required />

        <label>Address</label>
        <input type="text" value={payload.address} onChange={(e) => setPayload({ ...payload, address: e.target.value })} required />

        <label>Specialty</label>
        <input type="text" value={payload.specialty} onChange={(e) => setPayload({ ...payload, specialty: e.target.value })} required />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Suppliers