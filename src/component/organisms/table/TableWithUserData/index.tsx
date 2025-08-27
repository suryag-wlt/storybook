import React, { useState } from "react";
import "./TableWithUserData.css";
import { DataGrid, GridColDef, GridRowClassNameParams } from "@mui/x-data-grid";
import { Avatar, MenuItem, Pagination, Select } from "@mui/material";

import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";

interface User {
  id: number;
  s_no: string;
  user_name: string;
  review: string;
  rating: string;
  avatarUrl?: string;
  posted_on: string;
}

const allRows: User[] = [
  {
    id: 1,
    s_no: "01.",
    user_name: "Anjali_Rao",
    avatarUrl: "/asset/img/meera.png",
    review: "Average experience, expected better service.Average experience, expected better service.Average experience, expected better service.Average experience, expected better service.Average experience, expected better service.Average experience, expected better service.Average experience, expected better service.",
     rating: "4.5",
    posted_on: "12th Jan 2024",
  },
  {
    id: 2,
    s_no: "02.",
    user_name: "Rohit_Singh",
    avatarUrl: "/asset/img/arun.png",
    review: "Average experience, expected better service.",
    rating: "3.0",
    posted_on: "3rd Mar 2023",
  },
  {
    id: 3,
    s_no: "03.",
    user_name: "Meera_Patil",
    avatarUrl: "/asset/img/meera.png",
    review: "Fantastic support team and reliable service!",
    rating: "5.0",
    posted_on: "25th Dec 2022",
  },
  {
    id: 4,
    s_no: "04.",
    user_name: "Vikram_Naidu",
    avatarUrl: "/asset/img/arun.png",
    review: "Not satisfied with the turnaround time.",
    rating: "2.0",
    posted_on: "8th Nov 2021",
  },
  {
    id: 5,
    s_no: "05.",
    user_name: "Shruti_Verma",
    avatarUrl: "/asset/img/meera.png",
    review: "Very efficient and helpful customer service.",
    rating: "4.8",
    posted_on: "14th Feb 2024",
  },
  {
    id: 6,
    s_no: "06.",
    user_name: "Yash_Menon",
    avatarUrl: "/asset/img/arun.png",
    review: "Had to wait a lot, not happy.",
    rating: "1.5",
    posted_on: "20th Jun 2022",
  },
  {
    id: 7,
    s_no: "07.",
    user_name: "Divya_Kapoor",
    avatarUrl: "/asset/img/meera.png",
    review: "Smooth experience and friendly staff.",
    rating: "4.2",
    posted_on: "9th Jul 2023",
  },
  {
    id: 8,
    s_no: "08.",
    user_name: "Nikhil_Shah",
    avatarUrl: "/asset/img/arun.png",
    review: "Would not recommend, had issues with billing.",
    rating: "2.2",
    posted_on: "11th Oct 2020",
  },
  {
    id: 9,
    s_no: "09.",
    user_name: "Priya_Mohan",
    avatarUrl: "/asset/img/meera.png",
    review: "Responsive team and clear communication.",
    rating: "4.7",
    posted_on: "5th May 2024",
  },
  {
    id: 10,
    s_no: "10",
    user_name: "Karan_Joseph",
    avatarUrl: "/asset/img/arun.png",
    review: "Okayish experience. Can improve a lot.",
    rating: "3.1",
    posted_on: "22nd Aug 2021",
  },
  {
    id: 11,
    s_no: "11",
    user_name: "Sanya_Malik",
    avatarUrl: "/asset/img/meera.png",
    review: "Loved how quickly the problem was solved.",
    rating: "4.9",
    posted_on: "18th Mar 2023",
  },
  {
    id: 12,
    s_no: "12",
    user_name: "Amit_Tyagi",
    avatarUrl: "/asset/img/arun.png",
    review: "Delayed responses and no follow-up.",
    rating: "2.0",
    posted_on: "1st Jan 2022",
  },
  {
    id: 13,
    s_no: "13",
    user_name: "Neha_Sharma",
    avatarUrl: "/asset/img/meera.png",
    review: "Excellent and prompt service every time.",
    rating: "5.0",
    posted_on: "6th Apr 2024",
  },
  {
    id: 14,
    s_no: "14",
    user_name: "Tarun_Gupta",
    avatarUrl: "/asset/img/arun.png",
    review: "Not up to the mark. Disappointed.",
    rating: "1.8",
    posted_on: "30th Sep 2020",
  },
  {
    id: 15,
    s_no: "15",
    user_name: "Pooja_Agrawal",
    avatarUrl: "/asset/img/meera.png",
    review: "The app is user-friendly and reliable.",
    rating: "4.3",
    posted_on: "10th Oct 2023",
  },
  {
    id: 16,
    s_no: "16",
    user_name: "Manoj_Krishnan",
    avatarUrl: "/asset/img/arun.png",
    review: "Long wait times and no updates.",
    rating: "2.3",
    posted_on: "28th Nov 2021",
  },
  {
    id: 17,
    s_no: "17",
    user_name: "Ritika_Bajaj",
    avatarUrl: "/asset/img/meera.png",
    review: "Happy with the service overall.",
    rating: "4.1",
    posted_on: "7th Jul 2022",
  },
  {
    id: 18,
    s_no: "18",
    user_name: "Deepak_Rathi",
    avatarUrl: "/asset/img/arun.png",
    review: "Miscommunication led to inconvenience.",
    rating: "2.7",
    posted_on: "19th Aug 2019",
  },
  {
    id: 19,
    s_no: "19",
    user_name: "Sneha_Jain",
    avatarUrl: "/asset/img/meera.png",
    review: "Best support I've received in a while.",
    rating: "4.6",
    posted_on: "13th Apr 2024",
  },
  {
    id: 20,
    s_no: "20",
    user_name: "Rajesh_Das",
    avatarUrl: "/asset/img/arun.png",
    review: "App crashed frequently. Needs fixing.",
    rating: "1.9",
    posted_on: "17th Feb 2020",
  },
];

function TableWithUserData() {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  const pageSizeOptions = [10, 20, 30, 40, 50];

  const paginatedRows = allRows.slice(
    paginationModel.page * paginationModel.pageSize,
    paginationModel.page * paginationModel.pageSize + paginationModel.pageSize
  );

  const columns: GridColDef[] = [
    { field: "s_no", headerName: "S.No", width: 100 },
    {
      field: "user_name",
      headerName: "User Name",
      width: 270,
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
      field: "review",
      headerName: "Review",
      width: 500,
      cellClassName: "review-cell",
    },
    {
      field: "rating",
      headerName: "Rating",
      width: 250,
      renderCell: (params) => {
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
    { field: "posted_on", headerName: "Posted On", width: 160 },
  ];

  return (
    <div className="container-fluid" style={{ backgroundColor: "#EFEFEF" }}>
      <div className="container">
        <label>User Reviews Table</label>

        <DataGrid
          rows={paginatedRows}
          columns={columns}
          rowHeight={60}
          hideFooter
          disableColumnSelector
          disableColumnSorting
          disableRowSelectionOnClick
          getRowClassName={(params: GridRowClassNameParams) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : ""
          }
        />

        <div className="pagination d-flex justify-content-between align-items-center">
          <Select
            className="Items_per_page"
            value={paginationModel.pageSize}
            onChange={(e) =>
              setPaginationModel({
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

          {allRows.length > 10 && (
              <Pagination
                size="small"
                count={Math.ceil(allRows.length / paginationModel.pageSize)}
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

export default TableWithUserData;
