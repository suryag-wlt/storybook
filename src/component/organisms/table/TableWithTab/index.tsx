import React, { useState } from "react";
import "./tablewithtab.css";
import { DataGrid, GridColDef, GridRowClassNameParams } from "@mui/x-data-grid";
import Tooltip from "@mui/material/Tooltip";
import { MenuItem, Pagination, Select } from "@mui/material";

interface User {
  id: number;
  s_no: number;
  offer_title: string;
  offer_starts_at: string;
  offer_ends_at: string;
  posted_date: string;
  user_engagement: string;
}

const activeRows: User[] = [
  {
    id: 1,
    s_no: 1,
    offer_title: "Buy 2 Get 2",
    offer_starts_at: "27th Sep 2024",
    offer_ends_at: "30th Sep 2024",
    posted_date: "15th Sep 2024",
    user_engagement: "1,542",
  },
  {
    id: 2,
    s_no: 2,
    offer_title: "Buy 2 Get 2",
    offer_starts_at: "01st Aug 2024",
    offer_ends_at: "15th Aug 2024",
    posted_date: "10th Aug 2024",
    user_engagement: "5,541",
  },
  {
    id: 3,
    s_no: 3,
    offer_title: "Summer Combo",
    offer_starts_at: "10th Jul 2024",
    offer_ends_at: "20th Jul 2024",
    posted_date: "5th Jul 2024",
    user_engagement: "2,431",
  },
  {
    id: 4,
    s_no: 4,
    offer_title: "Flat 50% Off",
    offer_starts_at: "01st Dec 2024",
    offer_ends_at: "05th Dec 2024",
    posted_date: "28th Nov 2024",
    user_engagement: "4,983",
  },
  {
    id: 5,
    s_no: 5,
    offer_title: "New Year Blast",
    offer_starts_at: "30th Dec 2024",
    offer_ends_at: "01st Jan 2025",
    posted_date: "20th Dec 2024",
    user_engagement: "6,123",
  },
  {
    id: 6,
    s_no: 6,
    offer_title: "Diwali Dhamaka",
    offer_starts_at: "10th Nov 2024",
    offer_ends_at: "15th Nov 2024",
    posted_date: "1st Nov 2024",
    user_engagement: "7,002",
  },
  {
    id: 7,
    s_no: 7,
    offer_title: "Winter Warmers",
    offer_starts_at: "05th Jan 2025",
    offer_ends_at: "12th Jan 2025",
    posted_date: "1st Jan 2025",
    user_engagement: "3,876",
  },
  {
    id: 8,
    s_no: 8,
    offer_title: "Flash Friday",
    offer_starts_at: "18th Oct 2024",
    offer_ends_at: "19th Oct 2024",
    posted_date: "15th Oct 2024",
    user_engagement: "2,954",
  },
  {
    id: 9,
    s_no: 9,
    offer_title: "Weekend Steals",
    offer_starts_at: "22nd Jun 2024",
    offer_ends_at: "23rd Jun 2024",
    posted_date: "20th Jun 2024",
    user_engagement: "1,983",
  },
  {
    id: 10,
    s_no: 10,
    offer_title: "Mega Savings",
    offer_starts_at: "15th Oct 2024",
    offer_ends_at: "20th Oct 2024",
    posted_date: "10th Oct 2024",
    user_engagement: "6,741",
  },
  {
    id: 11,
    s_no: 11,
    offer_title: "Buy One Get One",
    offer_starts_at: "05th Sep 2024",
    offer_ends_at: "10th Sep 2024",
    posted_date: "01st Sep 2024",
    user_engagement: "4,001",
  },
  {
    id: 12,
    s_no: 12,
    offer_title: "Monsoon Bonanza",
    offer_starts_at: "01st Jul 2024",
    offer_ends_at: "07th Jul 2024",
    posted_date: "28th Jun 2024",
    user_engagement: "3,211",
  },
  {
    id: 13,
    s_no: 13,
    offer_title: "Festival Sale",
    offer_starts_at: "20th Oct 2024",
    offer_ends_at: "25th Oct 2024",
    posted_date: "18th Oct 2024",
    user_engagement: "7,100",
  },
  {
    id: 14,
    s_no: 14,
    offer_title: "Back to School",
    offer_starts_at: "10th Jun 2024",
    offer_ends_at: "17th Jun 2024",
    posted_date: "5th Jun 2024",
    user_engagement: "2,875",
  },
  {
    id: 15,
    s_no: 15,
    offer_title: "Tech Tuesday",
    offer_starts_at: "06th Aug 2024",
    offer_ends_at: "06th Aug 2024",
    posted_date: "01st Aug 2024",
    user_engagement: "5,343",
  },
  {
    id: 16,
    s_no: 16,
    offer_title: "Midweek Madness",
    offer_starts_at: "03rd Jul 2024",
    offer_ends_at: "03rd Jul 2024",
    posted_date: "30th Jun 2024",
    user_engagement: "2,657",
  },
  {
    id: 17,
    s_no: 17,
    offer_title: "Stock Clearance",
    offer_starts_at: "20th Aug 2024",
    offer_ends_at: "25th Aug 2024",
    posted_date: "18th Aug 2024",
    user_engagement: "3,954",
  },
  {
    id: 18,
    s_no: 18,
    offer_title: "Epic Deals",
    offer_starts_at: "01st Oct 2024",
    offer_ends_at: "05th Oct 2024",
    posted_date: "28th Sep 2024",
    user_engagement: "6,002",
  },
  {
    id: 19,
    s_no: 19,
    offer_title: "Flash Sale",
    offer_starts_at: "08th Sep 2024",
    offer_ends_at: "09th Sep 2024",
    posted_date: "6th Sep 2024",
    user_engagement: "2,893",
  },
  {
    id: 20,
    s_no: 20,
    offer_title: "Prime Week",
    offer_starts_at: "25th Nov 2024",
    offer_ends_at: "01st Dec 2024",
    posted_date: "20th Nov 2024",
    user_engagement: "8,421",
  },
];

const inactiveRows: User[] = [
  {
    id: 3,
    s_no: 3,
    offer_title: "Buy 2 Get 2",
    offer_starts_at: "27th Sep 2024",
    offer_ends_at: "30th Sep 2024",
    posted_date: "15th Sep 2024",
    user_engagement: "1,542",
  },
  {
    id: 4,
    s_no: 4,
    offer_title: "Buy 2 Get 2",
    offer_starts_at: "01th Aug 2024",
    offer_ends_at: "15th Aug 2024",
    posted_date: "10th Aug 2024",
    user_engagement: "5,541",
  },
];

function TableWithTab() {
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState<"active" | "inactive">("active");
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });

  const pageSizeOptions = [10, 20, 30, 40, 50];

  const getFilteredRows = (): User[] => {
    const currentRows = activeTab === "active" ? activeRows : inactiveRows;
    return currentRows.filter((row) =>
      row.offer_title.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const filteredRows = getFilteredRows();

  const columns: GridColDef<User>[] = [
    { field: "s_no", headerName: "S.No", width: 120 },
    { field: "offer_title", headerName: "Offer Title", width: 200 },
    { field: "offer_starts_at", headerName: "Offer Starts at", width: 250 },
    { field: "offer_ends_at", headerName: "Offer Ends at", width: 250 },
    { field: "posted_date", headerName: "Posted Date", width: 200 },
    {
      field: "user_engagement",
      headerName: "User Engagement",
      width: 200,
      renderCell: (params) => (
        <div className="d-flex align-items-center gap-2">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_4319_21910)">
              <path
                d="M12.75 15.75V14.25C12.75 13.4544 12.4339 12.6913 11.8713 12.1287C11.3087 11.5661 10.5456 11.25 9.75 11.25H3.75C2.95435 11.25 2.19129 11.5661 1.62868 12.1287C1.06607 12.6913 0.75 13.4544 0.75 14.25V15.75"
                stroke="#979797"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.75 8.25C8.40685 8.25 9.75 6.90685 9.75 5.25C9.75 3.59315 8.40685 2.25 6.75 2.25C5.09315 2.25 3.75 3.59315 3.75 5.25C3.75 6.90685 5.09315 8.25 6.75 8.25Z"
                stroke="#979797"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.25 15.7502V14.2502C17.2495 13.5855 17.0283 12.9397 16.621 12.4144C16.2138 11.889 15.6436 11.5138 15 11.3477"
                stroke="#979797"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12 2.34766C12.6453 2.51288 13.2173 2.88818 13.6257 3.41439C14.0342 3.9406 14.2559 4.58778 14.2559 5.25391C14.2559 5.92003 14.0342 6.56722 13.6257 7.09342C13.2173 7.61963 12.6453 7.99493 12 8.16016"
                stroke="#979797"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_4319_21910">
                <rect width="18" height="18" fill="white" />
              </clipPath>
            </defs>
          </svg>

          <span>{params.value}</span>
        </div>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: () => (
        <>
          <div className="flex justify-center">
            <div className="row">
              <div className="col-3">
                <Tooltip
                  title="Chat"
                  placement="top"
                  arrow
                  componentsProps={{
                    tooltip: {
                      className: "custom-tooltip-chat",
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
                      d="M7.5 14.9998C7.04167 14.9998 6.64931 14.8366 6.32292 14.5103C5.99653 14.1839 5.83333 13.7915 5.83333 13.3332V3.33317C5.83333 2.87484 5.99653 2.48248 6.32292 2.15609C6.64931 1.8297 7.04167 1.6665 7.5 1.6665H15C15.4583 1.6665 15.8507 1.8297 16.1771 2.15609C16.5035 2.48248 16.6667 2.87484 16.6667 3.33317V13.3332C16.6667 13.7915 16.5035 14.1839 16.1771 14.5103C15.8507 14.8366 15.4583 14.9998 15 14.9998H7.5ZM7.5 13.3332H15V3.33317H7.5V13.3332ZM4.16667 18.3332C3.70833 18.3332 3.31597 18.17 2.98958 17.8436C2.66319 17.5172 2.5 17.1248 2.5 16.6665V4.99984H4.16667V16.6665H13.3333V18.3332H4.16667Z"
                      fill="#979797"
                    />
                  </svg>
                </Tooltip>
              </div>
              <div className="col-3">
                <Tooltip
                  title="View"
                  placement="top"
                  arrow
                  componentsProps={{
                    tooltip: {
                      className: "custom-tooltip-view",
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
                      d="M10.0004 2.5C14.4938 2.5 18.2322 5.73313 19.0159 10C18.2322 14.2668 14.4938 17.5 10.0004 17.5C5.50693 17.5 1.76862 14.2668 0.984863 10C1.76862 5.73313 5.50693 2.5 10.0004 2.5ZM10.0004 15.8333C13.5301 15.8333 16.5504 13.3767 17.3149 10C16.5504 6.62336 13.5301 4.16667 10.0004 4.16667C6.47066 4.16667 3.45035 6.62336 2.68581 10C3.45035 13.3767 6.47066 15.8333 10.0004 15.8333ZM10.0004 13.75C7.92931 13.75 6.25038 12.0711 6.25038 10C6.25038 7.92893 7.92931 6.25 10.0004 6.25C12.0714 6.25 13.7504 7.92893 13.7504 10C13.7504 12.0711 12.0714 13.75 10.0004 13.75ZM10.0004 12.0833C11.151 12.0833 12.0837 11.1506 12.0837 10C12.0837 8.84942 11.151 7.91667 10.0004 7.91667C8.84983 7.91667 7.91705 8.84942 7.91705 10C7.91705 11.1506 8.84983 12.0833 10.0004 12.0833Z"
                      fill="#979797"
                    />
                  </svg>
                </Tooltip>
              </div>
              <div className="col-3">
                <Tooltip
                  title="Edit"
                  placement="top"
                  arrow
                  componentsProps={{
                    tooltip: {
                      className: "custom-tooltip-edit",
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
                      d="M13.4709 7.84034L12.1593 6.52875L3.52139 15.1667V16.4783H4.83299L13.4709 7.84034ZM14.7825 6.52875L16.0941 5.21715L14.7825 3.90554L13.4709 5.21715L14.7825 6.52875ZM5.60131 18.3332H1.6665V14.3983L14.1267 1.93814C14.4889 1.57596 15.0761 1.57596 15.4383 1.93814L18.0615 4.56135C18.4237 4.92353 18.4237 5.51076 18.0615 5.87294L5.60131 18.3332Z"
                      fill="#979797"
                    />
                  </svg>
                </Tooltip>
              </div>
              <div className="col-3">
                <Tooltip
                  title="Delete"
                  placement="top"
                  arrow
                  componentsProps={{
                    tooltip: {
                      className: "custom-tooltip-delete",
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
                      d="M5.9175 3.567V2H13.7525V3.567H17.67V5.134H16.103V16.8865C16.103 17.3192 15.7522 17.67 15.3195 17.67H4.3505C3.91779 17.67 3.567 17.3192 3.567 16.8865V5.134H2V3.567H5.9175ZM5.134 5.134V16.103H14.536V5.134H5.134ZM7.4845 7.4845H9.0515V13.7525H7.4845V7.4845ZM10.6185 7.4845H12.1855V13.7525H10.6185V7.4845Z"
                      fill="#979797"
                    />
                  </svg>
                </Tooltip>
              </div>
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
     <div className="" style={{ backgroundColor: "#EFEFEF" }}>
    <div className="">
      <div style={{ height: "100%", width: "100%" }}>
        <label htmlFor="" className="mb-2">
          Table With Tab
        </label>

        <div className="table-container table_with_tab d-flex">
          <div className="col-9 header_link">
            <div className="d-flex gap-4 tab-nav">
              <div className="table-item">
                <button
                  className={`tab-link ${
                    activeTab === "active" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("active")}
                >
                  Active Offers
                </button>
              </div>
              <div className="table-item">
                <button
                  className={`tab-link ${
                    activeTab === "inactive" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("inactive")}
                >
                  Inactive Offers
                </button>
              </div>
            </div>
          </div>

          <div className="col-3 input-group">
            <input
              type="text"
              className="border-0 rounded-0 search-input"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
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
          </div>
        </div>

        <DataGrid
          rows={filteredRows}
          columns={columns}
          disableColumnSelector
          disableColumnSorting
          pageSizeOptions={pageSizeOptions}
          paginationModel={paginationModel}
          onPaginationModelChange={(model) => setPaginationModel(model)}
          pagination
          disableRowSelectionOnClick
          getRowClassName={(params: GridRowClassNameParams) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : ""
          }
        />

        <div className="pagination d-flex justify-content-between">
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
          >
            {pageSizeOptions.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>

          {filteredRows.length > 10 && (
            <div className="pagination">
              <Pagination
                size="small"
                count={Math.ceil(
                  filteredRows.length / paginationModel.pageSize
                )}
                page={paginationModel.page + 1}
                onChange={(event, value) =>
                  setPaginationModel({ ...paginationModel, page: value - 1 })
                }
                variant="outlined"
                shape="rounded"
                color="primary"
              />
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

export default TableWithTab;
