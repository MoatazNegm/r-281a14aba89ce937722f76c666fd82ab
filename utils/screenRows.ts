// screenRows: display-only reading of what the stock screen loads. No imports. See TASK.md.
function isRecord(v: any): boolean {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function figureRows(rows: any): any {
  if (!Array.isArray(rows)) return [];
  return rows.map((row: any) => {
    if (!isRecord(row) || Number.isFinite(row.quantityInStock)) return row;
    const figure = row.quantityInStock !== undefined ? row.quantityInStock : row.quantity;
    return { ...row, quantityInStock: Number(figure) || 0 };
  });
}

function cleanLine(line: any): any {
  if (!isRecord(line) || line.components === undefined || line.components === null) return line;
  if (!Array.isArray(line.components)) return { ...line, components: [] };
  const components = line.components.filter(isRecord);
  return components.length === line.components.length ? line : { ...line, components };
}

function cleanOrder(order: any): any {
  if (!isRecord(order) || !Array.isArray(order.items)) return order;
  const items = order.items.map(cleanLine);
  const changed = items.some((line: any, i: number) => line !== order.items[i]);
  return changed ? { ...order, items } : order;
}

export function withoutEmptyParts(orders: any): any {
  if (!Array.isArray(orders)) return [];
  return orders.map(cleanOrder);
}
