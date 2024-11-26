import * as React from 'react';
import { cn } from '@/lib/utils';
import { MoveDown, MoveUp } from 'lucide-react';

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  minWidth?: string | number;
  showMinHeight?: boolean;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, minWidth, showMinHeight, ...props }, ref) => (
    <div
      className={`custom-scroll mt-6 w-full
        overflow-auto rounded-xl border border-gray-300
        ${showMinHeight ? 'min-h-screen' : 'min-h-[20rem]'}
       `}
    >
      <table
        ref={ref}
        style={{ minWidth: minWidth ?? '45rem' }}
        className={cn(`w-full`, className)}
        {...props}
      />
    </div>
  )
);

Table.displayName = 'Table';

type Header = { title: string | React.ReactNode; className?: string };

const TableHeaders: React.FC<{
  headers: Header[];
  onSort?: () => void;
  sortKey?: string;
  sortType?: string | null;
}> = ({ headers, onSort, sortKey, sortType }) => {
  return (
    <thead>
      <tr className="border-b border-gray-300 uppercase text-gray-400">
        {headers.map((header, index) => (
          <th
            onClick={() => {
              if (sortKey === header?.title) {
                onSort?.();
              }
            }}
            key={index}
            className={`size-10 p-4 text-[14px] font-normal ${
              header.className
            } ${sortKey ? 'cursor-pointer' : ''}`}
          >
            {header.title}
            {sortKey === header?.title && sortType && (
              <>
                {sortType === 'asc' && (
                  <span className="inline-block">
                    <MoveDown />
                  </span>
                )}
                {sortType === 'desc' && (
                  <span className="inline-block">
                    <MoveUp />
                  </span>
                )}
              </>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
};

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn('[&_tr]:border-b', className)} {...props} />
));

TableHeader.displayName = 'TableHeader';

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn('[&_tr:last-child]:border-0', className)}
    {...props}
  />
));
TableBody.displayName = 'TableBody';

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn('bg-primary font-medium text-primary-foreground', className)}
    {...props}
  />
));
TableFooter.displayName = 'TableFooter';

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      'border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted',
      className
    )}
    {...props}
  />
));
TableRow.displayName = 'TableRow';

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      'h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      className
    )}
    {...props}
  />
));
TableHead.displayName = 'TableHead';

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      'p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
      className
    )}
    {...props}
  />
));
TableCell.displayName = 'TableCell';

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn('mt-4 text-sm text-muted-foreground', className)}
    {...props}
  />
));
TableCaption.displayName = 'TableCaption';

export {
  Table,
  TableHeader,
  TableHeaders,
  TableBody,
  TableHead,
  TableRow,
  TableCell
};
