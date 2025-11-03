import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface LivestockPayload {
  animalType: string
  breed: string
  birthDate: Date
  status: 'healthy' | 'sick' | 'quarantined' | 'sold'
  is_healthy: boolean
  affliction: string
}

const Livestock = () => {
  const [payload, setPayload] = useState<LivestockPayload>({
    animalType: '',
    breed: '',
    birthDate: new Date(),
    status: 'healthy',
    is_healthy: true,
    affliction: '',
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      const body = {
        animalType: payload.animalType,
        breed: payload.breed,
        birthDate: payload.birthDate.toISOString().slice(0, 10),
        status: payload.status,
        is_healthy: payload.is_healthy,
        affliction: payload.affliction || null,
      }

      const response = await axios.post('http://localhost:8000/api/livestock/create/', body)
      if (response.status >= 200 && response.status < 300) {
        toast.success('Livestock submitted successfully!')
        // Reset form
        setPayload({
          animalType: '',
          breed: '',
          birthDate: new Date(),
          status: 'healthy',
          is_healthy: true,
          affliction: '',
        })
      } else {
        toast.error('Failed to submit livestock.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to submit livestock.')
      console.error('Error submitting livestock:', error)
    }
  }

  return (
    <>
      <h1>Livestock Form</h1>
      <hr />

      <form onSubmit={handleSubmit}>

        <label>Animal Type</label>
        <input type="text" value={payload.animalType} onChange={(e) => setPayload({ ...payload, animalType: e.target.value })} required />

        <label>Breed</label>
        <input type="text" value={payload.breed} onChange={(e) => setPayload({ ...payload, breed: e.target.value })} required />

        <label>Birth Date</label>
        <input type="date" value={payload.birthDate.toISOString().slice(0, 10)} onChange={(e) => setPayload({ ...payload, birthDate: new Date(e.target.value) })} required />

        <label>Status</label>
        <select className='inputField' value={payload.status} onChange={(e) => setPayload({ ...payload, status: e.target.value as LivestockPayload['status'] })}>
          <option value="healthy">Healthy</option>
          <option value="sick">Sick</option>
          <option value="quarantined">Quarantined</option>
          <option value="sold">Sold</option>
        </select>

        <label>Is Healthy?</label>
        <input type="checkbox" checked={payload.is_healthy} onChange={(e) => setPayload({ ...payload, is_healthy: e.target.checked })} />

        <label>Affliction</label>
        <input type="text" value={payload.affliction} onChange={(e) => setPayload({ ...payload, affliction: e.target.value })} />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Livestock