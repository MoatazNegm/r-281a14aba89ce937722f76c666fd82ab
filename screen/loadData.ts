// The stock screen's loader. The three reads and the four setters belong to the screen; keep their names and order.
export async function loadData(dataService: any, setItems: (v: any) => void, setAllOrders: (v: any) => void, setSuppliers: (v: any) => void, setLoading: (v: boolean) => void): Promise<void> {
  const [invData, orderData, suppData] = await Promise.all([
    dataService.getInventory(),
    dataService.getOrders(),
    dataService.getSuppliers()
  ]);
  setItems(invData);
  setAllOrders(orderData);
  setSuppliers(suppData);
  setLoading(false);
}
