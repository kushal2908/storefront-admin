import DataTable from '../../components/block/data-table';

export default function FinanceList() {
    return (
        <>
            <DataTable apiUrl="/products" columns={columns} getRowKey={(row) => row.id} />
        </>
    );
}

const columns = [
    {
        id: 'id',
        header: 'ID',
        cell: (row) => row.id,
        className: 'text-left',
    },
    {
        id: 'title',
        header: 'Title',
        cell: (row) => row.title,
    },
    {
        id: 'title',
        header: 'Title',
        cell: (row) => row.title,
    },
    {
        id: 'title',
        header: 'Title',
        cell: (row) => row.title,
    },
    {
        id: 'title',
        header: 'Title',
        cell: (row) => row.title,
    },
    {
        id: 'title',
        header: 'Title',
        cell: (row) => row.title,
    },
];
