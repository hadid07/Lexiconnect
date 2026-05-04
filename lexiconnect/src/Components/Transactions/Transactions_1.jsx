// import React from 'react'
// import { Table } from 'react-bootstrap'

// const Transactions_1 = () => {
//   return (
//     <div className='' style={{width:'100%'}}>
//       <p className='fw-bold' style={{ fontSize: '1.8vw' }}>Transactions</p>

//       <div className='m-2 border rounded p-2'>
      
//           <Table>
//             <thead>
//                 <tr>
//                     <td>Lawyer</td>
//                     <td>Selected Time</td>
//                     <td>Date</td>
//                     <td>Amount</td>
//                     <td>Status</td>
//                 </tr>
//             </thead>
//             <tbody>
                
//             </tbody>
//           </Table>
      
//       </div>
//     </div>
//   )
// }

// export default Transactions_1


import React from 'react'
import { Table } from 'react-bootstrap'

const Transactions_1 = () => {
  return (
    <div style={{ width: '100%' }}>
      <p className='fw-bold' style={{ fontSize: '1.8vw' }}>Transactions</p>

      <div className='m-2 border p-2 rounded p-0' style={{ overflow: 'hidden' }}>
        <Table className="mb-0">
          <thead>
            <tr>
              <th
                style={{
                  backgroundColor: '#F1F5FF',
                  borderTopLeftRadius: '70px',
                  padding: '12px'
                }}
              >
                Lawyer
              </th>
              <th style={{ backgroundColor: '#F1F5FF', padding: '12px' }}>Selected Time</th>
              <th style={{ backgroundColor: '#F1F5FF', padding: '12px' }}>Date</th>
              <th style={{ backgroundColor: '#F1F5FF', padding: '12px' }}>Amount</th>
              <th
                style={{
                  backgroundColor: '#F1F5FF',
                  borderTopRightRadius: '70px',
                  padding: '12px'
                }}
              >
                Status
              </th>
            </tr>
          </thead>
          
        </Table>
        <div className='text-center my-5'>
            <p>No Transactions yet</p>
          </div>
      </div>
    </div>
  )
}

export default Transactions_1
