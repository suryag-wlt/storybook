import React, { useState, useEffect } from "react";
import "./coupontable.css";
import { DataGrid, GridColDef, GridRowClassNameParams } from "@mui/x-data-grid";
import Tooltip from "@mui/material/Tooltip";
import { Menu, MenuItem, Button, Pagination, Select } from "@mui/material";
import { ArrowDropDown, ArrowDropUp } from "@mui/icons-material";

interface User {
  id: number;
  s_no: string;
  username: string;
  coupon_title: string;
  coupon_code: string;
  coupon_status: string;
}

export default function CouponTable() {
  const [rows, setRows] = useState<User[]>([
    {
      id: 1,
      s_no: "1",
      username: "Sharuk_45",
      coupon_title: "Summer Coupon",
      coupon_code: "541993",
      coupon_status: "Open",
    },
    {
      id: 2,
      s_no: "02",
      username: "Prasath_8",
      coupon_title: "Summer Coupon",
      coupon_code: "642399",
      coupon_status: "Close",
    },
    {
      id: 3,
      s_no: "03",
      username: "Ananya_3",
      coupon_title: "Birthday Coupon",
      coupon_code: "437261",
      coupon_status: "Open",
    },
    {
      id: 4,
      s_no: "04",
      username: "Ravi_12",
      coupon_title: "Birthday Coupon",
      coupon_code: "257080",
      coupon_status: "Close",
    },
    {
      id: 5,
      s_no: "05",
      username: "Meera_82",
      coupon_title: "Birthday Coupon",
      coupon_code: "984557",
      coupon_status: "Open",
    },
    {
      id: 6,
      s_no: "06",
      username: "Karthik_12",
      coupon_title: "Birthday Coupon",
      coupon_code: "415869",
      coupon_status: "Open",
    },
    {
      id: 7,
      s_no: "07",
      username: "Divya_7",
      coupon_title: "Birthday Coupon",
      coupon_code: "951896",
      coupon_status: "Open",
    },
    {
      id: 8,
      s_no: "08",
      username: "Sanjay_60",
      coupon_title: "Summer Coupon",
      coupon_code: "110195",
      coupon_status: "Close",
    },
    {
      id: 9,
      s_no: "09",
      username: "Pooja_98",
      coupon_title: "Summer Coupon",
      coupon_code: "666156",
      coupon_status: "Open",
    },
    {
      id: 10,
      s_no: "10",
      username: "Vikram_51",
      coupon_title: "Birthday Coupon",
      coupon_code: "631652",
      coupon_status: "Open",
    },
    {
      id: 11,
      s_no: "11",
      username: "Sneha_96",
      coupon_title: "Birthday Coupon",
      coupon_code: "901371",
      coupon_status: "Close",
    },
    {
      id: 12,
      s_no: "12",
      username: "Arun_21",
      coupon_title: "Summer Coupon",
      coupon_code: "373701",
      coupon_status: "Open",
    },
    {
      id: 13,
      s_no: "13",
      username: "Keerthi_2",
      coupon_title: "Summer Coupon",
      coupon_code: "503898",
      coupon_status: "Open",
    },
    {
      id: 14,
      s_no: "14",
      username: "Manoj_8",
      coupon_title: "Birthday Coupon",
      coupon_code: "428039",
      coupon_status: "Open",
    },
    {
      id: 15,
      s_no: "15",
      username: "Latha_44",
      coupon_title: "Summer Coupon",
      coupon_code: "999547",
      coupon_status: "Close",
    },
    {
      id: 16,
      s_no: "16",
      username: "Rahul_13",
      coupon_title: "Birthday Coupon",
      coupon_code: "642579",
      coupon_status: "Close",
    },
    {
      id: 17,
      s_no: "17",
      username: "Nisha_7",
      coupon_title: "Summer Coupon",
      coupon_code: "322388",
      coupon_status: "Open",
    },
    {
      id: 18,
      s_no: "18",
      username: "Kiran_10",
      coupon_title: "Summer Coupon",
      coupon_code: "816438",
      coupon_status: "Open",
    },
    {
      id: 19,
      s_no: "19",
      username: "Deepa_35",
      coupon_title: "Birthday Coupon",
      coupon_code: "754021",
      coupon_status: "Close",
    },
    {
      id: 20,
      s_no: "20",
      username: "Hari_70",
      coupon_title: "Summer Coupon",
      coupon_code: "283345",
      coupon_status: "Close",
    },
    {
      id: 21,
      s_no: "21",
      username: "Swathi_91",
      coupon_title: "Summer Coupon",
      coupon_code: "892691",
      coupon_status: "Open",
    },
    {
      id: 22,
      s_no: "22",
      username: "Ramesh_63",
      coupon_title: "Summer Coupon",
      coupon_code: "819262",
      coupon_status: "Close",
    },
    {
      id: 23,
      s_no: "23",
      username: "Priya_68",
      coupon_title: "Birthday Coupon",
      coupon_code: "341744",
      coupon_status: "Close",
    },
    {
      id: 24,
      s_no: "24",
      username: "Vivek_56",
      coupon_title: "Summer Coupon",
      coupon_code: "233185",
      coupon_status: "Open",
    },
    {
      id: 25,
      s_no: "25",
      username: "Aishwarya_81",
      coupon_title: "Birthday Coupon",
      coupon_code: "124186",
      coupon_status: "Close",
    },
    {
      id: 26,
      s_no: "26",
      username: "Dinesh_59",
      coupon_title: "Summer Coupon",
      coupon_code: "858419",
      coupon_status: "Close",
    },
    {
      id: 27,
      s_no: "27",
      username: "Lavanya_33",
      coupon_title: "Summer Coupon",
      coupon_code: "690895",
      coupon_status: "Close",
    },
    {
      id: 28,
      s_no: "28",
      username: "Suresh_31",
      coupon_title: "Summer Coupon",
      coupon_code: "754114",
      coupon_status: "Open",
    },
    {
      id: 29,
      s_no: "29",
      username: "Rekha_90",
      coupon_title: "Summer Coupon",
      coupon_code: "799423",
      coupon_status: "Close",
    },
    {
      id: 30,
      s_no: "30",
      username: "Raj_46",
      coupon_title: "Summer Coupon",
      coupon_code: "675237",
      coupon_status: "Close",
    },
    {
      id: 31,
      s_no: "31",
      username: "Bhavya_69",
      coupon_title: "Birthday Coupon",
      coupon_code: "523979",
      coupon_status: "Close",
    },
    {
      id: 32,
      s_no: "32",
      username: "Ajay_85",
      coupon_title: "Birthday Coupon",
      coupon_code: "810394",
      coupon_status: "Open",
    },
    {
      id: 33,
      s_no: "33",
      username: "Trisha_78",
      coupon_title: "Birthday Coupon",
      coupon_code: "832601",
      coupon_status: "Open",
    },
    {
      id: 34,
      s_no: "34",
      username: "Naveen_71",
      coupon_title: "Birthday Coupon",
      coupon_code: "835035",
      coupon_status: "Open",
    },
    {
      id: 35,
      s_no: "35",
      username: "Anjali_84",
      coupon_title: "Birthday Coupon",
      coupon_code: "146982",
      coupon_status: "Open",
    },
    {
      id: 36,
      s_no: "36",
      username: "Vasanth_32",
      coupon_title: "Birthday Coupon",
      coupon_code: "663096",
      coupon_status: "Close",
    },
    {
      id: 37,
      s_no: "37",
      username: "Sandhya_69",
      coupon_title: "Summer Coupon",
      coupon_code: "615593",
      coupon_status: "Close",
    },
    {
      id: 38,
      s_no: "38",
      username: "Varun_90",
      coupon_title: "Summer Coupon",
      coupon_code: "326880",
      coupon_status: "Open",
    },
    {
      id: 39,
      s_no: "39",
      username: "Neha_47",
      coupon_title: "Birthday Coupon",
      coupon_code: "208241",
      coupon_status: "Open",
    },
    {
      id: 40,
      s_no: "40",
      username: "Sunil_46",
      coupon_title: "Summer Coupon",
      coupon_code: "761005",
      coupon_status: "Close",
    },
    {
      id: 41,
      s_no: "41",
      username: "Shruti_96",
      coupon_title: "Summer Coupon",
      coupon_code: "132039",
      coupon_status: "Close",
    },
    {
      id: 42,
      s_no: "42",
      username: "Abhishek_21",
      coupon_title: "Birthday Coupon",
      coupon_code: "818083",
      coupon_status: "Close",
    },
    {
      id: 43,
      s_no: "43",
      username: "Jaya_29",
      coupon_title: "Birthday Coupon",
      coupon_code: "802722",
      coupon_status: "Open",
    },
    {
      id: 44,
      s_no: "44",
      username: "Kavya_65",
      coupon_title: "Birthday Coupon",
      coupon_code: "970470",
      coupon_status: "Open",
    },
    {
      id: 45,
      s_no: "45",
      username: "Mohan_9",
      coupon_title: "Summer Coupon",
      coupon_code: "666206",
      coupon_status: "Close",
    },
    {
      id: 46,
      s_no: "46",
      username: "Ishita_1",
      coupon_title: "Summer Coupon",
      coupon_code: "120303",
      coupon_status: "Close",
    },
    {
      id: 47,
      s_no: "47",
      username: "Aravind_12",
      coupon_title: "Summer Coupon",
      coupon_code: "889708",
      coupon_status: "Open",
    },
    {
      id: 48,
      s_no: "48",
      username: "Diya_16",
      coupon_title: "Birthday Coupon",
      coupon_code: "220221",
      coupon_status: "Open",
    },
    {
      id: 49,
      s_no: "49",
      username: "Ganesh_67",
      coupon_title: "Birthday Coupon",
      coupon_code: "893318",
      coupon_status: "Open",
    },
    {
      id: 50,
      s_no: "50",
      username: "Sharuk_45",
      coupon_title: "Summer Coupon",
      coupon_code: "541993",
      coupon_status: "Close",
    },
  ]);

  // column
  const columns: GridColDef<User>[] = [
    { field: "s_no", headerName: "S.No", width: 100 },
    { field: "username", headerName: "User Name", width: 260 },
    {
      field: "coupon_title",
      headerName: "Coupon Title",
      width: 300,
      renderHeader: () => (
        <>
          <Button
            onClick={handleTitleClick}
            endIcon={openTitle ? <ArrowDropUp /> : <ArrowDropDown />}
            style={{ textTransform: "none" }}
            className="dropdown-button"
          >
            Coupon Title
          </Button>
          <Menu
            anchorEl={anchorElTitle}
            open={openTitle}
            onClose={handleTitleClose}
          >
            <MenuItem
              onClick={() => handleTitleChange("")}
              style={{
                color: couponTitleFilter === "" ? "#EBA928" : "inherit",
              }}
            >
              All
            </MenuItem>
            <MenuItem
              onClick={() => handleTitleChange("Summer Coupon")}
              style={{
                color:
                  couponTitleFilter === "Summer Coupon" ? "#EBA928" : "inherit",
              }}
            >
              Summer Coupon
            </MenuItem>
            <MenuItem
              onClick={() => handleTitleChange("Birthday Coupon")}
              style={{
                color:
                  couponTitleFilter === "Birthday Coupon"
                    ? "#EBA928"
                    : "inherit",
              }}
            >
              Birthday Coupon
            </MenuItem>
          </Menu>
        </>
      ),
    },

    { field: "coupon_code", headerName: "Coupon Code", width: 230 },
    {
      field: "coupon_status",
      headerName: "Coupon Status",
      width: 300,
      renderHeader: () => (
        <>
          <Button
            onClick={handleHeaderClick}
            endIcon={open ? <ArrowDropUp /> : <ArrowDropDown />}
            style={{ textTransform: "none" }}
            className="dropdown-button"
          >
            Coupon Status
          </Button>
          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <MenuItem
              onClick={() => handleCoupenChange("")}
              style={{
                color: couponFilter === "" ? "#EBA928" : "inherit",
              }}
            >
              All
            </MenuItem>
            <MenuItem
              onClick={() => handleCoupenChange("Open")}
              style={{
                color: couponFilter === "Open" ? "#EBA928" : "inherit",
              }}
            >
              Opne
            </MenuItem>
            <MenuItem
              onClick={() => handleCoupenChange("Close")}
              style={{
                color: couponFilter === "Close" ? "#EBA928" : "inherit",
              }}
            >
              Close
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
      renderCell: (params) => {
        const isOpen = params.row.coupon_status === "Open";
        return (
          <Tooltip
            title={isOpen ? "Open" : "Close"}
            placement="top"
            arrow
            componentsProps={{
              tooltip: {
                className: "custom-tooltip",
              },
            }}
          >
            <div
              onClick={() => handleToggleStatus(params.row.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                cursor: "pointer",
              }}
            >
              {isOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.6368 12.6603L16.2971 5L17.4756 6.17851L8.6368 15.0173L3.3335 9.71407L4.51201 8.53557L8.6368 12.6603Z"
                    fill="#EBA928"
                  />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.1665 10.8332V9.1665H15.8332V10.8332H4.1665Z"
                    fill="#979797"
                  />
                </svg>
              )}
            </div>
          </Tooltip>
        );
      },
    },
  ];

  const [searchText, setSearchText] = React.useState("");
  const [filteredRows, setFilteredRows] = React.useState<User[]>([]);

  //  coupon Status Filter
  const [couponFilter, setcouponFilter] = useState<string>("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleHeaderClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleCoupenChange = (value: string) => {
    setcouponFilter(value);
    setAnchorEl(null);
  };

  const handleToggleStatus = (id: number) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id
          ? {
              ...row,
              coupon_status: row.coupon_status === "Open" ? "Close" : "Open",
            }
          : row
      )
    );
  };
  React.useEffect(() => {
    const filtered = rows.filter((row) => {
      return (
        row.username.toLowerCase().includes(searchText.toLowerCase()) &&
        (couponFilter ? row.coupon_status === couponFilter : true)
      );
    });
    setFilteredRows(filtered);
  }, [searchText, couponFilter, rows]);

  // couoen title filter
  const [couponTitleFilter, setCouponTitleFilter] = useState("");
  const [anchorElTitle, setAnchorElTitle] = useState<null | HTMLElement>(null);

  const openTitle = Boolean(anchorElTitle);

  const handleTitleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElTitle(event.currentTarget);
  };

  const handleTitleClose = () => {
    setAnchorElTitle(null);
  };

  const handleTitleChange = (value: string) => {
    setCouponTitleFilter(value);
    handleTitleClose();
  };

  useEffect(() => {
    const filtered = rows.filter((row) => {
      return (
        (couponFilter === "" || row.coupon_status === couponFilter) &&
        (couponTitleFilter === "" || row.coupon_title === couponTitleFilter)
      );
    });
    setFilteredRows(filtered);
  }, [couponFilter, couponTitleFilter, rows]);

  // pagination count and move buttom
  const pageSizeOptions = [10, 20, 30, 40, 50];
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });

  return (
     <div className="container-fliud" style={{ backgroundColor: "#EFEFEF" }}>
    <div className="container">
      <div style={{ height: "100%", width: "100%" }}>
        <label htmlFor="" className="mb-2">
          {" "}
          Coupon Table
        </label>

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
          pageSizeOptions={pageSizeOptions}
          disableRowSelectionOnClick={true}
          getRowClassName={(params: GridRowClassNameParams) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : ""
          }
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
            onChange={(event, value) =>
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
