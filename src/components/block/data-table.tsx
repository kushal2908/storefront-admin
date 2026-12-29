import { useId, useState } from 'react';
import type { Key, ReactNode } from 'react';
import { ChevronLeft, ChevronRight, CircleExclamationPoint, Inbox } from 'lucide-react';
import { useFetch } from '../../hooks';
import { cn } from '../../_lib/utils';
import { Select } from '../ui';

export type DataTableColumn<T> = {
    /** Unique column identifier. */
    id: string;
    header: ReactNode;
    /** Renders the cell content for a row. */
    cell: (row: T, index: number) => ReactNode;
    className?: string;
    headerClassName?: string;
};

export type DataTableProps<T> = {
    /** API endpoint returning an array of rows. Takes precedence over `data`. */
    apiUrl?: string;
    /** Local rows used when `apiUrl` is not provided. */
    data?: readonly T[];
    columns: readonly DataTableColumn<T>[];
    getRowKey?: (row: T, index: number) => Key;
    isLoading?: boolean;
    emptyMessage?: string;
    className?: string;
};

const PER_PAGE_OPTIONS = [25, 50, 100];
const PER_PAGE_SELECT_OPTIONS = PER_PAGE_OPTIONS.map((value) => ({
    label: String(value),
    value: String(value),
}));

const paginationButtonClassName =
    'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-secondary hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-40';

export default function DataTable<T>({
    apiUrl,
    data,
    columns,
    getRowKey,
    isLoading = false,
    emptyMessage = 'No results found.',
    className,
}: DataTableProps<T>) {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(PER_PAGE_OPTIONS[0]);
    const perPageId = useId();

    const { data: fetchedData, error: fetchError, isLoading: isFetching, refetch } = useFetch<T[]>(apiUrl);
    const rows = apiUrl ? (fetchedData ?? []) : (data ?? []);
    const loading = isLoading || isFetching;
    const error = apiUrl ? fetchError : null;

    const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
    const currentPage = Math.min(page, totalPages);
    const startIndex = (currentPage - 1) * perPage;
    const visibleRows = rows?.slice(startIndex, startIndex + perPage);
    const rangeStart = rows.length === 0 ? 0 : startIndex + 1;
    const rangeEnd = startIndex + visibleRows.length;
    const skeletonRowCount = Math.min(perPage, 5);

    const goToPage = (nextPage: number) => {
        setPage(Math.min(Math.max(nextPage, 1), totalPages));
    };

    return (
        <div className={cn('overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs', className)}>
            <div className="overflow-x-auto">
                <table data-slot="data-table" className="w-full border-collapse text-left text-sm">
                    <thead className="bg-secondary/60">
                        <tr className="border-b border-slate-200">
                            {columns.map((column) => (
                                <th
                                    key={column.id}
                                    scope="col"
                                    className={cn(
                                        'whitespace-nowrap px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500',
                                        column.headerClassName,
                                    )}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
                                <tr key={rowIndex} className="border-b border-slate-100 last:border-0">
                                    {columns.map((column) => (
                                        <td key={column.id} className="px-5 py-4">
                                            <div className="h-4 w-full max-w-32 animate-pulse rounded-full bg-slate-100 motion-reduce:animate-none" />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : error ? (
                            <tr>
                                <td colSpan={columns.length} className="px-5 py-14 text-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <CircleExclamationPoint aria-hidden="true" className="h-8 w-8 text-destructive" />
                                        <p role="alert" className="text-sm text-slate-500">
                                            {error.message}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={refetch}
                                            className="mt-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                        >
                                            Try again
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ) : visibleRows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-5 py-14 text-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <Inbox aria-hidden="true" className="h-8 w-8 text-slate-300" />
                                        <p className="text-sm text-slate-500">{emptyMessage}</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            visibleRows.map((row, rowIndex) => {
                                const index = startIndex + rowIndex;

                                return (
                                    <tr
                                        key={getRowKey ? getRowKey(row, index) : index}
                                        className="border-b border-slate-100 last:border-0 transition-colors hover:bg-secondary/40"
                                    >
                                        {columns.map((column) => (
                                            <td key={column.id} className={cn('px-5 py-4 align-middle text-slate-700', column.className)}>
                                                {column.cell(row, index)}
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {!loading && !error && rows.length > 0 ? (
                <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                        Showing {rangeStart}–{rangeEnd} of {rows.length}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                            <label htmlFor={perPageId} className="whitespace-nowrap text-xs text-slate-500">
                                Rows per page
                            </label>
                            <Select
                                id={perPageId}
                                options={PER_PAGE_SELECT_OPTIONS}
                                value={String(perPage)}
                                wrapperClassName="w-20"
                                className="h-9 py-1.5 pl-3 pr-9 text-xs"
                                onChange={(event) => {
                                    setPerPage(Number(event.target.value));
                                    setPage(1);
                                }}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="whitespace-nowrap text-xs text-slate-500">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button
                                type="button"
                                aria-label="Previous page"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage <= 1}
                                className={paginationButtonClassName}
                            >
                                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next page"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage >= totalPages}
                                className={paginationButtonClassName}
                            >
                                <ChevronRight aria-hidden="true" className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
