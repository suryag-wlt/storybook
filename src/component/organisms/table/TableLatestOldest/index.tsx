/* eslint-disable @typescript-eslint/no-explicit-any */
import  { useState } from "react";
import "./TableLatestOldest.css";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  Avatar,
  IconButton,
  MenuItem,
  Pagination,
  Select,
  Tooltip,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";

interface User {
  id: number;
  s_no: number;
  user_name: string;
  review: string;
  rating: string;
  avatarUrl?: string;
  posted_on: string;
  expandedContent?: {
    avatarUrl?: string;
    user_name: string;
    review: string;
  }[];
}

const allRows: User[] = [
  {
    id: 1,
    s_no: 1,
    user_name: "Arun_Kumar_21",
    avatarUrl: "/asset/img/arun.png",
    review:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.",
    rating: "4.0",
    posted_on: "15th Sep 2025",
    expandedContent: [
      {
        user_name: "Zara",
        avatarUrl: "/asset/img/arun.png",
        review:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.",
      },
    ],
  },
  {
    id: 2,
    s_no: 2,
    user_name: "Ravi",
    avatarUrl: "/asset/img/arun.png",
    review:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    rating: "2.0",
    posted_on: "15th Sep 2024",
    expandedContent: [
      {
        user_name: "Zara",
        avatarUrl: "/asset/img/meera.png",
        review:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.",
      },
    ],
  },
];

function WltTableLatestOldest() {
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState<"latest" | "oldest">("latest");
  const [expandedRowId, setExpandedRowId] = useState<number | null>(null);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const pageSizeOptions = [10, 20, 30, 40, 50];

  const getFilteredRows = (): User[] => {
    const sorted = [...allRows].sort((a, b) => {
      const dateA = new Date(a.posted_on.replace(/(\d+)(st|nd|rd|th)/, "$1"));
      const dateB = new Date(b.posted_on.replace(/(\d+)(st|nd|rd|th)/, "$1"));
      return activeTab === "latest"
        ? dateB.getTime() - dateA.getTime()
        : dateA.getTime() - dateB.getTime();
    });
    return sorted.filter((row) =>
      row.user_name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const filteredRows = getFilteredRows();
  const paginatedRows = filteredRows.slice(
    paginationModel.page * paginationModel.pageSize,
    paginationModel.page * paginationModel.pageSize + paginationModel.pageSize
  );

  const processedRows: any[] = [...paginatedRows];
  if (expandedRowId !== null) {
    const index = processedRows.findIndex((r) => r.id === expandedRowId);
    if (index !== -1) {
      processedRows.splice(index + 1, 0, {
        id: `expanded-${expandedRowId}`,
        type: "expanded",
        parentId: expandedRowId,
      });
    }
  }

  const renderExpandedRowContent = (row: User) => {
    const expanded = row.expandedContent;
    console.log(expanded);

    if (!expanded || expanded.length === 0) return null;

    return (
      <>
        {expanded.map((item, index) => (
          <div className="MuiDataGrid-row expanded-row">
            <div className="MuiDataGrid-cell review-cell">
              <div className="expanded-content" key={index}>
                <div className="row">
                  <div className="col-2 d-flex align-items-center justify-center user_avator">
                    <div className="col-4">
                      <Avatar
                        src={item.avatarUrl || ""}
                        sx={{ width: 40, height: 40, fontSize: 14 }}
                      >
                        {item.user_name[0]}
                      </Avatar>
                    </div>
                    <div className="col-6">
                      <p className="p-0 mb-0"> {item.user_name}</p>
                    </div>
                  </div>
                  <div className="col-9">
                    <div className="review-container" style={{ fontSize: 13, color: "#555" }}>
                      {item.review}
                    </div>
                  </div>
                  <div className="col-1">
                    <div className="row">
                      <div className="col-2">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M15.7279 9.65685L14.3137 8.24264L5 17.5564V18.9706H6.41421L15.7279 9.65685ZM17.1421 8.24264L18.5563 6.82843L17.1421 5.41421L15.7279 6.82843L17.1421 8.24264ZM7.24264 20.9706H3V16.7279L16.435 3.29289C16.8256 2.90237 17.4587 2.90237 17.8492 3.29289L20.6777 6.12132C21.0682 6.51184 21.0682 7.14501 20.6777 7.53553L7.24264 20.9706Z"
                            fill="#979797"
                          />
                        </svg>
                      </div>
                      <div className="col-2">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.1009 4.28079V2.40039H16.5029V4.28079H21.2039V6.16119H19.3235V20.2642C19.3235 20.7835 18.9026 21.2044 18.3833 21.2044H5.2205C4.70125 21.2044 4.2803 20.7835 4.2803 20.2642V6.16119H2.3999V4.28079H7.1009ZM6.1607 6.16119V19.324H17.4431V6.16119H6.1607ZM8.9813 8.98179H10.8617V16.5034H8.9813V8.98179ZM12.7421 8.98179H14.6225V16.5034H12.7421V8.98179Z"
                            fill="#979797"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  };

  const columns: GridColDef[] = [
    {
      field: "expand",
      headerName: "",
      width: 50,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => {
        if (params.row.type === "expanded") return null;
        const isExpanded = expandedRowId === params.row.id;
        return (
          <IconButton
            onClick={() => setExpandedRowId(isExpanded ? null : params.row.id)}
            size="small"
          >
            {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        );
      },
    },
    { field: "s_no", headerName: "S.No", width: 70 },
    {
      field: "user_name",
      headerName: "User Name",
      width: 180,
      renderCell: (params) =>
        params.row.type === "expanded" ? null : (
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
      field: "review",
      headerName: "Review",
      width: 510,
      renderCell: (params) => {
        if (params.row.type === "expanded") {
          const parentRow = allRows.find((r) => r.id === params.row.parentId);
          return parentRow ? renderExpandedRowContent(parentRow) : null;
        }
        return params.value;
      },
    },
    {
      field: "rating",
      headerName: "Rating",
      width: 200,
      renderCell: (params) => {
        if (params.row.type === "expanded") return null;
        const rating = parseFloat(params.value);
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating - fullStars >= 0.5;
        const totalStars = 5;
        return (
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ margin: "0 8px" }}>{rating.toFixed(1)}</span>
            {[...Array(fullStars)].map((_, i) => (
              <StarIcon key={i} style={{ color: "#EBA928" }} />
            ))}
            {hasHalfStar && <StarHalfIcon style={{ color: "#EBA928" }} />}
            {[...Array(totalStars - fullStars - (hasHalfStar ? 1 : 0))].map(
              (_, i) => (
                <StarBorderIcon key={i} style={{ color: "#B7B7B7" }} />
              )
            )}
          </div>
        );
      },
    },
    {
      field: "posted_on",
      headerName: "Posted On",
      width: 180,
      renderCell: (params) =>
        params.row.type === "expanded" ? null : params.value,
    },
    {
      field: "action",
      headerName: "Action",
      width: 80,
      sortable: false,
      renderCell: (params) =>
        params.row.type === "expanded" ? null : (
          <div className="flex justify-center">
            <Tooltip title="Chat" arrow placement="top">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 20V4L22 12L3 20ZM5 17L16.85 12L5 7V10.5L11 12L5 13.5V17Z"
                  fill="#979797"
                />
              </svg>
            </Tooltip>
            <Tooltip title="View" arrow placement="top">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 21V4H14L14.4 6H20V16H13L12.6 14H7V21H5ZM14.65 14H18V8H12.75L12.35 6H7V12H14.25L14.65 14Z"
                  fill="#979797"
                />
              </svg>
            </Tooltip>
          </div>
        ),
    },
  ];

  return (
    <div className="container-fluid" style={{ backgroundColor: "#EFEFEF" }}>
      <div className="container">
        <label className="mb-2">Table With Tab</label>
        <div className="table-container table_with_tab d-flex">
          <div className="col-9 header_link">
            <div className="d-flex gap-4 tab-nav">
              <button
                className={`tab-link ${activeTab === "latest" ? "active" : ""}`}
                onClick={() => {
                  setActiveTab("latest");
                  setPaginationModel({ ...paginationModel, page: 0 });
                }}
              >
                Latest
              </button>
              <button
                className={`tab-link ${activeTab === "oldest" ? "active" : ""}`}
                onClick={() => {
                  setActiveTab("oldest");
                  setPaginationModel({ ...paginationModel, page: 0 });
                }}
              >
                Oldest
              </button>
            </div>
          </div>
          <div className="col-3 input-group">
            <input
              type="text"
              className="border-0 rounded-0 search-input"
              placeholder="Search"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPaginationModel({ ...paginationModel, page: 0 });
              }}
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
        <div style={{ position: "relative" }}>
          <DataGrid
            rows={processedRows}
            columns={columns}
            hideFooter
            disableColumnSelector
            disableColumnSorting
            disableRowSelectionOnClick
            getRowId={(row) => row.id}
            getRowHeight={(params) =>
              params.model.type === "expanded" ? 120 : null
            }
          />
        </div>
        <div className="pagination">
          <Select
            className="Items_per_page"
            value={paginationModel.pageSize}
            onChange={(e) =>
              setPaginationModel({ pageSize: Number(e.target.value), page: 0 })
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
              onChange={(_event, value) =>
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

export default WltTableLatestOldest;
