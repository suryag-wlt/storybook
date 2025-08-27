
const Wlttabledemo = () => {
  return (
    <>
     <div className="table-responsive bg-white custom-table-wrapper">
                        <table className="table table-striped mb-0 wlt-bm-lil-pending-documents-table"
                            style={{minWidth:" 2338px;"}}>
                            <thead>
                                <tr>
                                    <th>S.No</th>
                                    <th>Customer Name</th>
                                    <th>Bank</th>
                                    <th>Documents</th>
                                    <th>Tele-Leader</th>
                                    <th>Tele-Caller</th>
                                    <th>Mobile No.</th>
                                    <th>Alt Mobile No.</th>
                                    <th>Location</th>
                                    <th>Age</th>
                                    <th>Vehicle Number</th>
                                    <th>Vehicle Make</th>
                                    <th>Vehicle Model</th>
                                    <th>Vehicle Model</th>
                                    <th>Total Km</th>
                                    <th>IBB Value</th>
                                    <th>Type of Employment</th>
                                    <th>Loan Type</th>
                                    <th>Loan Amount</th>
                                    <th className="sticky-action-column">Action</th>
                                </tr>
                            </thead>
                            <tbody id="customer-table-body">
                                <tr>
                                    <td>01.</td>
                                    <td>Padmanaban</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#bankDetails">
                                        HDFC</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#documentsList">
                                        View</td>
                                    <td>Aarthi</td>
                                    <td>Aravind</td>
                                    <td>+91 68787 54632</td>
                                    <td>+91 68787 54632</td>
                                    <td>Coimbatore</td>
                                    <td>54</td>
                                    <td>TN 34 AB 1234</td>
                                    <td>Honda</td>
                                    <td>City</td>
                                    <td>2020</td>
                                    <td>15000</td>
                                    <td>5.5L</td>
                                    <td>Salaried</td>
                                    <td>Personal Loan</td>
                                    <td>500000</td>
                                    <td className="sticky-action-column">
                                        <div className="dropdown wlt-bm-lil-action-dropdown">
                                            <button className="btn btn-add-info btn-outline-style me-2 dropdown-toggle"
                                                type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Update
                                                <span className="wlt-bm-lil-updateIcon">
                                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 12L4.5 7.5H13.5L9 12Z" fill="#1DBF73" />
                                                    </svg>
                                                </span>
                                            </button>
                                            <ul className="dropdown-menu" style={{width: "auto;"}}>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#creditApprovedPending">Credit Approved
                                                        Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#pendingModal">Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#approvedModal">Approved</a></li>
                                            </ul>
                                        </div>
                                        <button className="btn btn-status btn-sm" data-bs-toggle="modal"
                                            data-bs-target="#change-status-btn">Status</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>01.</td>
                                    <td>Padmanaban</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#bankDetails">
                                        HDFC</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#documentsList">
                                        View</td>
                                    <td>Aarthi</td>
                                    <td>Aravind</td>
                                    <td>+91 68787 54632</td>
                                    <td>+91 68787 54632</td>
                                    <td>Coimbatore</td>
                                    <td>54</td>
                                    <td>TN 34 AB 1234</td>
                                    <td>Honda</td>
                                    <td>City</td>
                                    <td>2020</td>
                                    <td>15000</td>
                                    <td>5.5L</td>
                                    <td>Salaried</td>
                                    <td>Personal Loan</td>
                                    <td>500000</td>
                                    <td className="sticky-action-column">
                                        <div className="dropdown wlt-bm-lil-action-dropdown">
                                            <button className="btn btn-add-info btn-outline-style me-2 dropdown-toggle"
                                                type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Update
                                                <span className="wlt-bm-lil-updateIcon">
                                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 12L4.5 7.5H13.5L9 12Z" fill="#1DBF73" />
                                                    </svg>
                                                </span>
                                            </button>
                                            <ul className="dropdown-menu">
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#creditApprovedPending">Credit Approved
                                                        Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#pendingModal">Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#approvedModal">Approved</a></li>
                                            </ul>
                                        </div>
                                        <button className="btn btn-status btn-sm" data-bs-toggle="modal"
                                            data-bs-target="#change-status-btn">Status</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>01.</td>
                                    <td>Padmanaban</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#bankDetails">
                                        HDFC</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#documentsList">
                                        View</td>
                                    <td>Aarthi</td>
                                    <td>Aravind</td>
                                    <td>+91 68787 54632</td>
                                    <td>+91 68787 54632</td>
                                    <td>Coimbatore</td>
                                    <td>54</td>
                                    <td>TN 34 AB 1234</td>
                                    <td>Honda</td>
                                    <td>City</td>
                                    <td>2020</td>
                                    <td>15000</td>
                                    <td>5.5L</td>
                                    <td>Salaried</td>
                                    <td>Personal Loan</td>
                                    <td>500000</td>
                                    <td className="sticky-action-column">
                                        <div className="dropdown wlt-bm-lil-action-dropdown">
                                            <button className="btn btn-add-info btn-outline-style me-2 dropdown-toggle"
                                                type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Update
                                                <span className="wlt-bm-lil-updateIcon">
                                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 12L4.5 7.5H13.5L9 12Z" fill="#1DBF73" />
                                                    </svg>
                                                </span>
                                            </button>
                                            <ul className="dropdown-menu" style={{width: "auto;"}}>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#creditApprovedPending">Credit Approved
                                                        Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#pendingModal">Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#approvedModal">Approved</a></li>
                                            </ul>
                                        </div>
                                        <button className="btn btn-status btn-sm" data-bs-toggle="modal"
                                            data-bs-target="#change-status-btn">Status</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>01.</td>
                                    <td>Padmanaban</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#bankDetails">
                                        HDFC</td>
                                    <td className="tableDataLink" data-bs-toggle="modal" data-bs-target="#documentsList">
                                        View</td>
                                    <td>Aarthi</td>
                                    <td>Aravind</td>
                                    <td>+91 68787 54632</td>
                                    <td>+91 68787 54632</td>
                                    <td>Coimbatore</td>
                                    <td>54</td>
                                    <td>TN 34 AB 1234</td>
                                    <td>Honda</td>
                                    <td>City</td>
                                    <td>2020</td>
                                    <td>15000</td>
                                    <td>5.5L</td>
                                    <td>Salaried</td>
                                    <td>Personal Loan</td>
                                    <td>500000</td>
                                    <td className="sticky-action-column">
                                        <div className="dropdown wlt-bm-lil-action-dropdown">
                                            <button className="btn btn-add-info btn-outline-style me-2 dropdown-toggle"
                                                type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                                Update
                                                <span className="wlt-bm-lil-updateIcon">
                                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 12L4.5 7.5H13.5L9 12Z" fill="#1DBF73" />
                                                    </svg>
                                                </span>
                                            </button>
                                            <ul className="dropdown-menu" style={{width: "auto"}}>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#creditApprovedPending">Credit Approved
                                                        Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#pendingModal">Pending</a></li>
                                                <li><a className="dropdown-item" href="#" data-bs-toggle="modal"
                                                        data-bs-target="#approvedModal">Approved</a></li>
                                            </ul>
                                        </div>
                                        <button className="btn btn-status btn-sm" data-bs-toggle="modal"
                                            data-bs-target="#change-status-btn">Status</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div> 
    </>
  )
}

export default Wlttabledemo
