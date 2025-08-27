import React, { useMemo, useState } from "react";
import { ICON } from "../../assets";
import "./couponTable.css";
import WltLabel from "../../component/atoms/WltLabel";
import WltButton from "../../component/atoms/WltButton/Button";

type TableData = {
  userName: string;
  couponTitle: string;
  couponCode: string;
  couponStatus: string;
  page?: string | number;
};

type WltTableProps = {
  data: TableData[];
};

const WltCouponTable: React.FC<WltTableProps> = ({ data }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  //data filter
  const [CouponStatusFilter, setCouponStatusFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [tableData, setTableData] = useState<TableData[]>(data);
  const [couponTitleFilter, setCouponTitleFilter] = useState("All");
  const [showCouponTitleDropdown, setShowCouponTitleDropdown] = useState(false);

  const uniqueCouponTitles = useMemo(()=> [
    "All",
    ...Array.from(new Set(tableData.map((item) => item.couponTitle))),
  ],[tableData]);

  const filteredData = tableData.filter((item) => {
    const couponStatusMatch =
      CouponStatusFilter === "All" || item.couponStatus === CouponStatusFilter;
    const couponTitleMatch =
      couponTitleFilter === "All" || item.couponTitle === couponTitleFilter;
    const nameMatch = item.userName
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return couponStatusMatch && couponTitleMatch && nameMatch;
  });





  
  //pagination
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const [showDataCount, setShowDataCount] = useState(false);
  const getPagination = (
    currentPage: number,
    totalPages: number
  ): (number | string)[] => {
    const pages: (number | string)[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    if (currentPage === 1) {
      pages.push(1, 2, 3, "...", totalPages);
    } else if (currentPage === 2) {
      pages.push(1, 2, 3, "...", totalPages);
    } else if (currentPage === 3) {
      pages.push(1, "...", 2, 3, 4, "...", totalPages);
    } else if (currentPage >= 4 && currentPage <= totalPages - 3) {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
    } else if (currentPage === totalPages - 2) {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
    } else if (currentPage === totalPages - 1) {
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    } else if (currentPage === totalPages) {
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    }

    return pages;
  };

  return (
    <div className="wlt-table-responsive table-responsive mt-3">
      <WltLabel title="Coupon Table" fontSize="14px" />
      <div className="wlt-table-nav-bar">
        <input
          type="text"
          className="form-control form-control-sm wlt-table-nav-search"
          placeholder="Search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <ICON.search className="wlt-tale-nav-icon" />
      </div>
      <table className="table table-responsive wlt-table">
        <thead className="wlt-table-header">
          <tr>
            <th className="ps-3">
              <WltLabel title="S.No" color="" />
            </th>
            <th>
              <WltLabel title="User Name" color="" />
            </th>
            <th className="wlt-table-thead-couponTitle">
              <div
                onClick={() =>
                  setShowCouponTitleDropdown(!showCouponTitleDropdown)
                }
                className="couponTitle-dropdown-trigger"
              >
                <WltLabel title="Coupon Title" color="" />
                <ICON.paginationDownArrow
                  className="wlt-table-thead-couponStatus-downArrow"
                  style={{
                    transform: showCouponTitleDropdown
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                    transition: "0.3s",
                    marginLeft: 4,
                  }}
                />
              </div>

              {showCouponTitleDropdown && (
                <div className="couponStatus-dropdown">
                  {uniqueCouponTitles.map((title, index) => (
                    <div
                      key={index}
                      className={couponTitleFilter === title ? "active" : ""}
                      onClick={() => {
                        setCouponTitleFilter(title);
                        setShowCouponTitleDropdown(false);
                      }}
                    >
                      {title}
                    </div>
                  ))}
                </div>
              )}
            </th>

            <th>
              <WltLabel title="Coupon Code" color="" />
            </th>
            <th
              className="wlt-table-thead-couponStatus"
              style={{ position: "relative" }}
            >
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="couponStatus-dropdown-trigger"
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                <WltLabel title="Coupon Status" color="" />
                <ICON.paginationDownArrow
                  className="wlt-table-thead-couponStatus-downArrow"
                  style={{
                    transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "0.3s",
                    marginLeft: 4,
                  }}
                />
              </div>

              {showDropdown && (
                <div className="couponStatus-dropdown">
                  <div
                    className={CouponStatusFilter === "All" ? "active" : ""}
                    onClick={() => {
                      setCouponStatusFilter("All");
                      setShowDropdown(false);
                    }}
                  >
                    All
                  </div>
                  <div
                    className={CouponStatusFilter === "Open" ? "active" : ""}
                    onClick={() => {
                      setCouponStatusFilter("Open");
                      setShowDropdown(false);
                    }}
                  >
                    Open
                  </div>
                  <div
                    className={CouponStatusFilter === "Close" ? "active" : ""}
                    onClick={() => {
                      setCouponStatusFilter("Close");
                      setShowDropdown(false);
                    }}
                  >
                    Close
                  </div>
                </div>
              )}
            </th>

            <th>
              <WltLabel title="Action" color="" />
            </th>
          </tr>
        </thead>
        <tbody className="wlt-table-body">
          {paginatedData.map((item, index) => (
            <React.Fragment key={index}>
              <tr
                id={`row-${(currentPage - 1) * itemsPerPage + index}`}
                className={`wlt-table-body-row ${
                  index % 2 === 0 ? "odd-row" : "even-row"
                }`}
              >
                <td className="ps-3">
                  {String(
                    (currentPage - 1) * itemsPerPage + index + 1
                  ).padStart(2, "0")}
                  .
                </td>
                <td>{item.userName}</td>
                <td>{item.couponTitle}</td>
                <td>{item.couponCode}</td>
                <td>{item.couponStatus}</td>
                <td>
                  <div
                    className="tooltip-wrapper"
                    onClick={() => {
                      const globalIndex =
                        (currentPage - 1) * itemsPerPage + index;

                      const updated = [...tableData];
                      const currentRow = updated[globalIndex];

                      updated[globalIndex] = {
                        ...currentRow,
                        couponStatus:
                          currentRow.couponStatus === "Open" ? "Close" : "Open",
                      };

                      setTableData(updated);
                    }}
                  >
                    {item.couponStatus === "Open" ? (
                      <>
                        <ICON.tick className="wlt-table-action-chat-icon" />
                        <div className="custom-tooltip">Open</div>
                      </>
                    ) : (
                      <>
                        <ICON.minus className="wlt-table-action-chat-icon" />
                        <div className="custom-tooltip">Close</div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <div className="wlt-table-pagination d-flex flex-wrap justify-content-between align-items-center px-3 py-2">
        <div className="wlt-table-pagination-left-side d-flex align-items-center gap-2 mb-2 mb-md-0">
          <span className="wlt-pagination-label">Items per page</span>
          <div className="wlt-pagination-custom-dropdown">
            <div
              className="wlt-pagination-page"
              onClick={() => setShowDataCount(!showDataCount)}
            >
              <WltButton
                className="wlt-secondary wlt-pagination-page-btn"
                buttonText={itemsPerPage}
              />
              <ICON.paginationDownArrow
                style={{
                  transform: showDataCount ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "0.3s",
                }}
              />
            </div>
            {showDataCount && (
              <div className="wlt-pagination-page-count">
                {[10, 20, 30, 40, 50].map((count) => (
                  <div
                    key={count}
                    className={`wlt-pagination-dropdown-option ${
                      itemsPerPage === count ? "active" : ""
                    }`}
                    onClick={() => {
                      setItemsPerPage(count);
                      setShowDataCount(false);
                    }}
                  >
                    {count}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="wlt-table-pagination-right-side d-flex align-items-center gap-1 flex-wrap justify-content-end">
          <span
            className={`pagination-nav ${currentPage === 1 ? "disabled" : ""}`}
            onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          >
            <ICON.arrowLeft className="wlt-table-pagination-arrow-icon" /> Pre
          </span>

          {getPagination(currentPage, totalPages).map((page, index) =>
            page === "..." ? (
              <span key={`ellipsis-${index}`} className="pagination-ellipsis">
                ...
              </span>
            ) : (
              <span
                key={page}
                className={`pagination-page ${
                  currentPage === page ? "active" : ""
                }`}
                onClick={() => typeof page === "number" && setCurrentPage(page)}
              >
                {page}
              </span>
            )
          )}

          <span
            className={`pagination-nav ${
              currentPage === totalPages ? "disabled" : ""
            }`}
            onClick={() =>
              currentPage < totalPages && setCurrentPage(currentPage + 1)
            }
          >
            Nex <ICON.arrowRight className="wlt-table-pagination-arrow-icon" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default WltCouponTable;
