import { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table"
import {fetchSales} from '../../lib/api'

interface SalesData {
    id:string
    item: number
    quantitySold: number
    saleDate: Date
    totalPrice: number
    payementMethod: string
}

const Sales = () => {
  const [salesData, setSalesData] = useState<SalesData[]>([])
  const [error, setError] = useState<string | null>(null)

  let currentSalesTotal = 0;

  useEffect(() => {
    const fetchData = async () => {
      try {
        let sales: SalesData[] = await fetchSales()
        setSalesData(sales)
      } catch (error) {
        setError(error.message as string)
        console.error('Error fetching sales data:', error)
        // Set default data on error
        setSalesData([
            {id: '1', item: 101, quantitySold: 5, saleDate: new Date(), totalPrice: 500, payementMethod: 'Credit Card'},
            {id: '2', item: 102, quantitySold: 3, saleDate: new Date(), totalPrice: 300, payementMethod: 'Cash'},
            {id: '3', item: 103, quantitySold: 7, saleDate: new Date(), totalPrice: 700, payementMethod: 'Debit Card'},
        ])
      }
    }

    fetchData()
  }, [])

  const calculateTotal = () => {
    let total = 0
    for (var i=0; i<salesData.length;i++){
        total += salesData[i].totalPrice
    }
    currentSalesTotal = total
  }
  
  calculateTotal()

  return (
    <>
    <div>
        {error && <p className="text-red-500">{error}</p>}
    </div>
    <Table>
      <TableCaption>Sales volumes for the past week</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">ID</TableHead>
          <TableHead>Item</TableHead>
          <TableHead>Quantity Sold</TableHead>
          <TableHead>Sale Date</TableHead>
          <TableHead>Payment Method</TableHead>
          <TableHead className="text-right">Total Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {salesData.map((sale) => (
          <TableRow key={sale.id}>
            <TableCell className="font-medium">{sale.id}</TableCell>
            <TableCell>{sale.item}</TableCell>
            <TableCell>{sale.quantitySold}</TableCell>
            <TableCell>{sale.payementMethod}</TableCell>
            <TableCell>{sale.saleDate}</TableCell>
            <TableCell className="text-right">{sale.totalPrice}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">{currentSalesTotal}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
    </>
  )
}

export default Sales