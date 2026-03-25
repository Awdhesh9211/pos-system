import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import LoadingSkeleton from './LoadingSkeleton';

const DataTable = ({ columns, data, isLoading, emptyMessage = 'No data found.', className }) => {
  if (isLoading) return <LoadingSkeleton rows={5} />;

  return (
    <div className={cn('rounded-xl border border-border overflow-hidden bg-card', className)}>
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={cn('text-xs font-semibold uppercase tracking-wider', col.headerClass)}
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {!data || data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center text-muted-foreground py-12">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, idx) => (
              <TableRow key={row.id ?? idx} className="hover:bg-muted/40 transition-colors">
                {columns.map((col) => (
                  <TableCell key={col.key} className={col.cellClass}>
                    {col.render ? col.render(row) : row[col.key] ?? '-'}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataTable;
