import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

interface CropPayload {
  cropName: string
  plantingDate: Date
  expectedHarvestDate: Date
  status: 'growing' | 'harvested' | 'quarantined'
  actualHarvestDate: Date
  yieldQuantity: number
  yieldUnits: string
  is_infested: boolean
  infestation: string
}

const Crops = () => {
  const [payload, setPayload] = useState<CropPayload>({
    cropName: '',
    plantingDate: new Date(),
    expectedHarvestDate: new Date(),
    status: 'growing',
    actualHarvestDate: new Date(),
    yieldQuantity: 0,
    yieldUnits: '',
    is_infested: false,
    infestation: ''
  })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    try {
      const body = {
        cropName: payload.cropName,
        plantingDate: payload.plantingDate.toISOString().slice(0, 10),
        expectedHarvestDate: payload.expectedHarvestDate.toISOString().slice(0, 10),
        status: payload.status,
        actualHarvestDate: payload.actualHarvestDate ? payload.actualHarvestDate.toISOString().slice(0, 10) : null,
        yieldQuantity: payload.yieldQuantity,
        yieldUnits: payload.yieldUnits,
        is_infested: payload.is_infested,
        infestation: payload.infestation || null,
      }

      const response = await axios.post('http://localhost:8000/api/crops/create/', body)

      if (response.status >= 200 && response.status < 300) {
        toast.success('Crop data submitted successfully!')
        // Reset form
        setPayload({
          cropName: '',
          plantingDate: new Date(),
          expectedHarvestDate: new Date(),
          status: 'growing',
          actualHarvestDate: new Date(),
          yieldQuantity: 0,
          yieldUnits: '',
          is_infested: false,
          infestation: ''
        })
      } else {
        toast.error('Failed to submit crop data.')
        console.error('Response:', response)
      }
    } catch (error) {
      toast.error('Failed to submit crop data.')
      console.error('Error submitting crop data:', error)
    }
  }

  return (
    <>
      <h1>Crops Form</h1>
      <hr/>

      <form onSubmit={handleSubmit}>
  
        <label htmlFor="crop-name">Crop</label>
        <input 
          type='text'
          value={payload.cropName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, cropName: e.target.value })
          }
          required
        />

        <label htmlFor="planting-date">Planting Date</label>
        <input
          type="date"
          value={payload.plantingDate.toISOString().slice(0, 10)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, plantingDate: new Date(e.target.value) })
          }
          required
        />

        <label htmlFor="expected-harvest-date">Expected Harvest Date</label>
        <input
          type='date'
          value={payload.expectedHarvestDate.toISOString().slice(0,10)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, expectedHarvestDate: new Date(e.target.value) })
          }
          required
        />

        <label htmlFor="status">Status</label>
        <select className='inputField' value={payload.status} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPayload({ ...payload, status: e.target.value as CropPayload['status'] })}>
          <option value="growing">Growing</option>
          <option value="harvested">Harvested</option>
          <option value="quarantined">Quarantined</option>
        </select>

        <label htmlFor="actual-harvest-date">Actual Harvest Date</label>
        <input
          type='date'
          value={payload.actualHarvestDate.toISOString().slice(0,10)}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, actualHarvestDate: new Date(e.target.value) })
          }
          required
        />

        <label htmlFor="yield-quantity">Yield Quantity</label>
        <input 
          type='number'
          step='any'
          value={payload.yieldQuantity}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, yieldQuantity: Number(e.target.value) })
          }
          required
        />

        <label htmlFor="yield-units">Yield Units</label>
        <select className='inputField' value={payload.yieldUnits} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPayload({ ...payload, yieldUnits: e.target.value })}>
          <option value="grams">Grams</option>
          <option value="tonnes">Tonnes</option>
          <option value="bundle">Bundle</option>
        </select>

        <label htmlFor="is_infested">Infested?</label>
        <input
          type="checkbox"
          checked={payload.is_infested}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, is_infested: e.target.checked })
          }
        />

        <label htmlFor="infestation">Infestation</label>
        <input 
          type='text'
          value={payload.infestation}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPayload({ ...payload, infestation: e.target.value })
          }
          required
        />

        <button type="submit">Submit</button>
      </form>

      <Link to="/"><button>Back</button></Link>
    </>
  )
}

export default Crops