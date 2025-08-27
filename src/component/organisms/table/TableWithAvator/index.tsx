import React, { useEffect, useState } from "react";
import { DataGrid, GridColDef, GridRowClassNameParams } from "@mui/x-data-grid";
import Tooltip from "@mui/material/Tooltip";
import { MenuItem, Pagination, Select, Avatar } from "@mui/material";
import "./TableWithAvator.css";


interface User {
  id: number;
  s_no: string;
  username: string;
  avatarUrl?: string;
  total_purchases: number;
  subscribed_date: string;
}

const rows: User[] = [
  {
    id: 1,
    s_no: "01.",
    username: "Arun_Kumar_21",
    avatarUrl: "/asset/img/arun.png",
    total_purchases: 12,
    subscribed_date: "27th Sep 2024",
  },
  {
    id: 2,
    s_no: "02.",
    username: "Meera_Jain_08",
    avatarUrl: "/asset/img/meera.png",
    total_purchases: 29,
    subscribed_date: "26th Mar 2024",
  },
    {
    id: 3,
    s_no: "03.",
    username: "Meera_Jain_08",
    avatarUrl: "/asset/img/meera.png",
    total_purchases: 29,
    subscribed_date: "26th Mar 2024",
  },
  
  
];

function TableWithAvator() {
  const [searchText, setSearchText] = useState("");
  const [filteredRows, setFilteredRows] = useState<User[]>(rows);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });

  const pageSizeOptions = [10, 20, 30, 40, 50];

  useEffect(() => {
    const filtered = rows.filter((row) =>
      row.username.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRows(filtered);
  }, [searchText]);

  const columns: GridColDef[] = [
    { field: "s_no", headerName: "S.No", width: 100 },
    {
      field: "username",
      headerName: "User Name",
      width: 350,
      renderCell: (params) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar
            alt={params.value}
            src={params.row.avatarUrl}
            sx={{ width: 30, height: 30 }}
          />
          <span>{params.value}</span>
        </div>
      ),
    },
    {
      field: "total_purchases",
      headerName: "Total Purchases",
      width: 340,
      sortable: true,
    },
    {
      field: "subscribed_date",
      headerName: "Subscribed Date",
      width: 300,
      sortable: true,
    },
    {
      field: "action",
      headerName: "Action",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: () => (
        <Tooltip
          title="Chat"
          placement="top"
          arrow
          componentsProps={{
            tooltip: {
              className: "custom-tooltip",
            },
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.54562 12.5001L0.833496 15.4167V2.50008C0.833496 2.03985 1.2066 1.66675 1.66683 1.66675H14.1668C14.6271 1.66675 15.0002 2.03985 15.0002 2.50008V12.5001H4.54562ZM3.96918 10.8334H13.3335V3.33341H2.50016V11.9877L3.96918 10.8334ZM6.66683 14.1667H15.1978L16.6668 15.321V6.66675H17.5002C17.9604 6.66675 18.3335 7.03985 18.3335 7.50008V18.7501L14.6214 15.8334H7.50016C7.03993 15.8334 6.66683 15.4603 6.66683 15.0001V14.1667Z"
              fill="#EBA928"
            />
          </svg>
        </Tooltip>
      ),
    },
  ];
const CustomSortAscIcon = () => <span>↑</span>;
const CustomSortDescIcon = () => <span>↓</span>;


  return (
    <div className="container-fliud" style={{ backgroundColor: "#EFEFEF" }}>
      <div className="container">
        <label className="mb-2">Table Avator</label>
        <div className="table-container">
          <div className="input-group">
            <span className="input-group-text">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.5233 12.4626L16.7353 15.6746L15.6746 16.7353L12.4626 13.5233C11.3077 14.4473 9.843 15 8.25 15C4.524 15 1.5 11.976 1.5 8.25C1.5 4.524 4.524 1.5 8.25 1.5C11.976 1.5 15 4.524 15 8.25C15 9.843 14.4473 11.3077 13.5233 12.4626ZM12.0185 11.9061C12.9356 10.9609 13.5 9.6717 13.5 8.25C13.5 5.34938 11.1506 3 8.25 3C5.34938 3 3 5.34938 3 8.25C3 11.1506 5.34938 13.5 8.25 13.5C9.6717 13.5 10.9609 12.9356 11.9061 12.0185L12.0185 11.9061Z"
                  fill="#EBA928"
                />
              </svg>
            </span>
            <input
              type="text"
              className="border-0 rounded-0 search-input"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>
<DataGrid
  rows={filteredRows.slice(
    paginationModel.page * paginationModel.pageSize,
    (paginationModel.page + 1) * paginationModel.pageSize
  )}
  columns={columns}
  disableColumnSelector
  checkboxSelection
  paginationMode="client"
  disableRowSelectionOnClick
  getRowClassName={(params: GridRowClassNameParams) =>
    params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : ""
  }
  localeText={{
    paginationRowsPerPage: "Items per page:",
  }}
  slots={{
    columnSortedAscendingIcon: CustomSortAscIcon,
    columnSortedDescendingIcon: CustomSortDescIcon,
   
  }}
/>


        <div className="pagination">
          <Select
            className="Items_per_page"
            value={paginationModel.pageSize}
            onChange={(e) =>
              setPaginationModel({
                ...paginationModel,
                pageSize: Number(e.target.value),
                page: 0,
              })
            }
          >
            {pageSizeOptions.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>

          {filteredRows.length > 10 && (
            <Pagination
              size="small"
              count={Math.ceil(filteredRows.length / paginationModel.pageSize)}
              page={paginationModel.page + 1}
              onChange={(event, value) =>
                setPaginationModel({ ...paginationModel, page: value - 1 })
              }
              variant="outlined"
              shape="rounded"
              color="primary"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TableWithAvator;
