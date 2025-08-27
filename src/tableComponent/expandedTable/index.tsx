import React, { useEffect, useState } from "react";
import { ICON } from "../../assets";
import "./expandedTable.css";
import WltLabel from "../../component/atoms/WltLabel";
import WltButton from "../../component/atoms/WltButton/Button";

type TableData = {
  userName: string;
  viewCount: string;
  viewDuration: string;
  reposts: string;
  shares: string;
  saves: string;
  totalPurchases: string;
  subscription: string;
  page?: string | number;
  offer1title: string;
  offer1value: string;
  offer2title: string;
  offer2value: string;
  offer3title: string;
  offer3value: string;
  other: string;
  othervalue: string;
};

type WltTableProps = {
  data: TableData[];
};

const WltTable: React.FC<WltTableProps> = ({ data }) => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const toggleRow = (index: number) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      const allUserNames = filteredData.map((d) => d.userName);
      setSelectedRows(allUserNames);
    }
    setSelectAll(!selectAll);
  };

  const handleRowSelect = (userName: string) => {
    const updated = selectedRows.includes(userName)
      ? selectedRows.filter((name) => name !== userName)
      : [...selectedRows, userName];
    setSelectedRows(updated);

    const pageSelected = paginatedData.every((item) =>
      updated.includes(item.userName)
    );
    setSelectAll(pageSelected);
  };

  const [subscriptionFilter, setSubscriptionFilter] = useState("All");
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = data.filter((item) => {
    const subscriptionMatch =
      subscriptionFilter === "All" || item.subscription === subscriptionFilter;
    const nameMatch = item.userName
      .toLowerCase()
      .includes(searchText.toLowerCase());
    return subscriptionMatch && nameMatch;
  });
  useEffect(() => {
    const newTotalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (currentPage > newTotalPages) {
      setCurrentPage(1);
    }
  }, [filteredData, itemsPerPage, currentPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const [showDataCount, setShowDataCount] = useState(false);

  const getSmartPagination = (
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
    <div className="wlt-table-responsive table-responsive">
      <WltLabel title="Expanded Table" fontSize="14px" />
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
            <th className="wlt-table-checkbox ps-3">
              <input
                type="checkbox"
                className="custom-checkbox "
                name="all-check"
                checked={selectAll}
                onChange={handleSelectAll}
              />
            </th>
            <th className="wlt-table-expanded-arrowdown"></th>
            <th>
              <WltLabel title="S.No" color="" />
            </th>
            <th>
              <WltLabel title="User Name" color="" />
            </th>
            <th>
              <WltLabel title="View Count" color="" />
            </th>
            <th>
              <WltLabel title="View Duration" color="" />
            </th>
            <th>
              <WltLabel title="Reposts" color="" />
            </th>
            <th>
              <WltLabel title="Shares" color="" />
            </th>
            <th>
              <WltLabel title="Saves" color="" />
            </th>
            <th>
              <WltLabel title="Total Purchases" color="" />
            </th>
            <th
              className="wlt-table-thead-Subscription"
              style={{ position: "relative" }}
            >
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="subscription-dropdown-trigger"
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                <WltLabel title="Subscription Status" color="" />
                <ICON.paginationDownArrow
                  className="wlt-table-thead-Subscription-downArrow"
                  style={{
                    transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "0.3s",
                    marginLeft: 4,
                  }}
                />
              </div>

              {showDropdown && (
                <div className="subscription-dropdown">
                  <div
                    className={subscriptionFilter === "All" ? "active" : ""}
                    onClick={() => {
                      setSubscriptionFilter("All");
                      setShowDropdown(false);
                    }}
                  >
                    All
                  </div>
                  <div
                    className={
                      subscriptionFilter === "Subscribed" ? "active" : ""
                    }
                    onClick={() => {
                      setSubscriptionFilter("Subscribed");
                      setShowDropdown(false);
                    }}
                  >
                    Subscribed
                  </div>
                  <div
                    className={
                      subscriptionFilter === "Not Subscribed" ? "active" : ""
                    }
                    onClick={() => {
                      setSubscriptionFilter("Not Subscribed");
                      setShowDropdown(false);
                    }}
                  >
                    Not Subscribed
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
                <td className="wlt-table-checkbox ps-3">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    name={`user-check-${item.userName}`}
                    checked={selectedRows.includes(item.userName)}
                    onChange={() => handleRowSelect(item.userName)}
                  />
                </td>
                <td
                  onClick={() => toggleRow(index)}
                  style={{ cursor: "pointer" }}
                >
                  <ICON.arrowDown
                    style={{
                      transform:
                        expandedRow === index
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      transition: "0.3s",
                    }}
                  />
                </td>
                <td>
                  {String(
                    (currentPage - 1) * itemsPerPage + index + 1
                  ).padStart(2, "0")}
                  .
                </td>
                <td>{item.userName}</td>
                <td>{item.viewCount}</td>
                <td>{item.viewDuration}</td>
                <td>{item.reposts}</td>
                <td>{item.shares}</td>
                <td>{item.saves}</td>
                <td>{item.totalPurchases}</td>
                <td>{item.subscription}</td>
                <td>
                  <div className="tooltip-wrapper">
                    <ICON.chat className="wlt-table-action-chat-icon" />
                    <div className="custom-tooltip">Chat</div>
                  </div>
                </td>
              </tr>

              {expandedRow === index && (
                <tr className="sub-table-row">
                  <td colSpan={12}>
                    <div className="sub-table-content">
                      <table className="sub-inner-table">
                        <thead className="sub-inner-table-thead">
                          <tr>
                            <th>Offer Post</th>
                            <th>View Count</th>
                          </tr>
                        </thead>
                        <tbody className="sub-inner-table-tbody">
                          <tr>
                            <td>{item.offer1title}</td>
                            <td>{item.offer1value}</td>
                          </tr>
                          <tr>
                            <td>{item.offer2title}</td>
                            <td>{item.offer2value}</td>
                          </tr>
                          <tr>
                            <td>{item.offer3title}</td>
                            <td>{item.offer3value}</td>
                          </tr>
                          <tr>
                            <td>{item.other}</td>
                            <td>{item.othervalue}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                </tr>
              )}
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

          {getSmartPagination(currentPage, totalPages).map((page, index) =>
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

export default WltTable;
