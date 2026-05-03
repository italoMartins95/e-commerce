import { cloneElement, useEffect, useState } from 'react'
import {
  MRT_PaginationState,
  MRT_RowData,
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table'

import { MdModeEdit } from 'react-icons/md'
import { MdDelete } from 'react-icons/md'

import { Box, IconButton } from '@mui/material'

import { TOrde, TPaginatedTableProps, TTableResponse } from './types'
import './Table.scss'

export const PaginateTable = ({
  columns,
  refresh,
  updateCustomIcon,
  handleChangeTable,
  handleUpdateRegister,
  handleDeleteRegister,
}: TPaginatedTableProps) => {
  const [data, setData] = useState<Array<MRT_RowData>>([])
  const [rowCount, setRowCount] = useState<number>(0)
  const [sorting, setSorting] = useState<Array<TOrde>>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [search, setSearch] = useState('')
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  })

  useEffect(() => {
    const searchData = async () => {
      setIsLoading(true)

      const skip = pagination.pageIndex * pagination.pageSize
      const take = pagination.pageSize
      const order = sorting[0]?.id
      const typeOrder = sorting[0]?.desc ? 'desc' : 'asc'

      const response: TTableResponse = await handleChangeTable({
        take,
        skip,
        search,
        order,
        typeOrder,
      })

      setData(await response.content)
      setRowCount(await response.count)
      setIsLoading(false)
    }

    searchData()
  }, [pagination.pageIndex, pagination.pageSize, search, sorting, refresh])

  const table = useMaterialReactTable({
    columns,
    data,
    enableFullScreenToggle: false,
    enableDensityToggle: false,
    manualPagination: true,
    enableColumnActions: false,
    enableColumnFilters: true,
    enableHiding: true,
    enableRowActions: true,
    rowCount,
    state: {
      isLoading,
      pagination,
      sorting,
    },
    localization: {
      rowsPerPage: 'Itens por página',
      actions: 'Ações',
      noRecordsToDisplay: 'Não há registros...',
      search: 'Buscar',
      clearSearch: 'Limpar busca',
      showHideSearch: 'Exibir/ocultar busca',
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onGlobalFilterChange: (query) => {
      setSearch(query)
      setPagination({
        pageIndex: 0,
        pageSize: pagination.pageSize,
      })
    },
    renderRowActions: ({ row }) => [
      <Box key={row.id}>
        <IconButton
          sx={{ ':hover': { background: 'transparent' } }}
          onClick={() => handleUpdateRegister(row.original)}
        >
          {updateCustomIcon ? (
            cloneElement(updateCustomIcon, { className: 'editButton' })
          ) : (
            <MdModeEdit className='editButton' />
          )}
        </IconButton>
        <IconButton
          sx={{ ':hover': { background: 'transparent' } }}
          onClick={() => handleDeleteRegister(row.original)}
        >
          <MdDelete className='trashButton' />
        </IconButton>
      </Box>,
    ],
  })

  return <MaterialReactTable table={table} />
}
