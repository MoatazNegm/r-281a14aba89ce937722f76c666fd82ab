# Contract

## loadData (screen/loadData.ts)
`loadData(dataService, setItems, setAllOrders, setSuppliers, setLoading): Promise<void>`
`dataService` has three async reads, each resolving to a list: `getInventory()` (stock rows), `getOrders()` (orders),
`getSuppliers()`. It stands for the screen's service object; a test passes a fake object with these three methods.

## Data (sample)
Stock row: `{ id:'1', sku:'A-1', quantityInStock: 4, quantityReserved: 1, unit:'pcs' }`
Older stored row: `{ id:'2', sku:'B-2', quantity: 7, unit:'pcs' }` (no `quantityInStock`)
Order: `{ id:'o1', status:'OPEN', items:[ { id:'i1', components:[ {id:'c1', status:'ORDERED'}, null ] } ] }`
