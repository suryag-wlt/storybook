import React, { useState } from "react";
import "./datatable.css";
import { DataGrid, GridColDef, GridRowClassNameParams } from "@mui/x-data-grid";
import Tooltip from "@mui/material/Tooltip";
import { Menu, MenuItem, Button, Pagination, Select, IconButton } from "@mui/material";
import { ArrowDropDown, ArrowDropUp } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
interface User {
  id: number;
  s_no: number;
  username: string;
  view_count: string;
  view_duration: string;
  reposts: number;
  shares: string;
  saves: number;
  subscription_status: string;
}

const rows: User[] = [
  {
    id: 1,
    s_no: 1,
    username: "Arun_Kumar_21",
    view_count: "45K",
    view_duration: "28 Hrs",
    reposts: 320,
    shares: "35K",
    saves: 412,
    subscription_status: "Subscribed",
  },
  {
    id: 2,
    s_no: 2,
    username: "Meera_Jain_08",
    view_count: "72K",
    view_duration: "19 Hrs",
    reposts: 210,
    shares: "48K",
    saves: 298,
    subscription_status: "Not Subscribed",
  },
  
];

function WltDataGridProDemo() {
  const [searchText, setSearchText] = React.useState("");
  const [filteredRows, setFilteredRows] = React.useState<User[]>([]);
  const [subscriptionFilter, setSubscriptionFilter] = useState<string>("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleHeaderClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSubscriptionChange = (value: string) => {
    setSubscriptionFilter(value);
    setAnchorEl(null);
  };

  const pageSizeOptions = [10, 20, 30, 40, 50];

  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });
const [expandedRowId, setExpandedRowId] = useState<number | null>(null);

  React.useEffect(() => {
    const filtered = rows.filter((row) => {
      return (
        row.username.toLowerCase().includes(searchText.toLowerCase()) &&
        (subscriptionFilter
          ? row.subscription_status === subscriptionFilter
          : true)
      );
    });
    setFilteredRows(filtered);
  }, [searchText, subscriptionFilter]);

  const columns: GridColDef<User>[] = [
{
  field: "expand",
  headerName: "",
  width: 50,
  sortable: false,
  disableColumnMenu: true,
  renderCell: (params) => {
    const isExpanded = expandedRowId === params.id;
    return (
      <IconButton
        onClick={() =>
          setExpandedRowId(isExpanded ? null : (params.id as number))
        }
        size="small"
      >
        {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
      </IconButton>
    );
  },
},

    { field: "s_no", headerName: "S.No", width: 90 },
    { field: "username", headerName: "User Name", width: 180 },
    { field: "view_count", headerName: "View Count", width: 140 },
    { field: "view_duration", headerName: "View Duration", width: 150 },
    { field: "reposts", headerName: "Reposts", width: 110 },
    { field: "shares", headerName: "Shares", width: 110 },
    { field: "saves", headerName: "Saves", width: 110 },
    {
      field: "subscription_status",
      headerName: "Subscription Status",
      width: 200,
      renderHeader: () => (
        <>
          <Button
            onClick={handleHeaderClick}
            endIcon={open ? <ArrowDropUp /> : <ArrowDropDown />}
            style={{ textTransform: "none" }}
            className="dropdown-button"
          >
            Subscription Status
          </Button>
          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <MenuItem
              onClick={() => handleSubscriptionChange("")}
              style={{
                color: subscriptionFilter === "" ? "#EBA928" : "inherit",
              }}
            >
              All
            </MenuItem>
            <MenuItem
              onClick={() => handleSubscriptionChange("Subscribed")}
              style={{
                color:
                  subscriptionFilter === "Subscribed" ? "#EBA928" : "inherit",
              }}
            >
              Subscribed
            </MenuItem>
            <MenuItem
              onClick={() => handleSubscriptionChange("Not Subscribed")}
              style={{
                color:
                  subscriptionFilter === "Not Subscribed"
                    ? "#EBA928"
                    : "inherit",
              }}
            >
              Not Subscribed
            </MenuItem>
          </Menu>
        </>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: () => (
        <Tooltip title="Chat" placement="top" arrow componentsProps={{
              tooltip: {
                className: "custom-tooltip",
              },
            }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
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
          </div>
        </Tooltip>
      ),
    },
  ];
  

  return (
          <div className="" style={{ backgroundColor: "#EFEFEF" }}>
    
    <div className="">
      <div style={{ height: "100%", width: "100%" }}>
        <label htmlFor="" className="mb-2"> Entendable Table</label>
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
              placeholder="Search "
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
          disableColumnSorting
          initialState={{
            pagination: {
              paginationModel: {
                page: 0, 
              },
            },
          }}
          pageSizeOptions={pageSizeOptions} 
          disableRowSelectionOnClick={true}
          getRowClassName={(params: GridRowClassNameParams) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : ""
          }
          checkboxSelection={true}
          localeText={{
            paginationRowsPerPage: "Items per page:",
          }}
        />
        <div className="pagination">
          <Select
            className="Items_per_page"
            labelId="page-size-label"
            value={paginationModel.pageSize}
            onChange={(e) =>
              setPaginationModel({
                ...paginationModel,
                pageSize: Number(e.target.value),
                page: 0,
              })
            }
            MenuProps={{
              classes: { paper: "custom-select-dropdown" },
              anchorOrigin: {
                vertical: "top",
                horizontal: "left",
              },
              transformOrigin: {
                vertical: "bottom",
                horizontal: "left",
              },
            }}
          >
            {pageSizeOptions.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>

          <Pagination
            size="small"
            count={Math.ceil(filteredRows.length / paginationModel.pageSize)}
            page={paginationModel.page + 1}
            onChange={(_event, value) =>
              setPaginationModel({ ...paginationModel, page: value - 1 })
            }
            variant="outlined"
            shape="rounded"
            color="primary"
          />
        </div>
      </div>
    </div>
    </div>
    
  );
}


export default WltDataGridProDemo;      