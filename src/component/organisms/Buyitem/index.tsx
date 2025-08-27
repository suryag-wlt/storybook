import Select, { StylesConfig } from "react-select";
import React, { useEffect, useRef, useState } from "react";
import "./index.css";

interface OptionType {
  value?: string;
  label?: string;
}
interface BuySectionProps {
  mode?: "BuyItem" | "Item";
  label: string;
  labelSize?: string;
  labelColor?: string;

  options?: OptionType[];
  onChange?: (value: OptionType | null) => void;

  placeholder?: string;

  width?: string;
  border?: string;
  borderRadius?: string;
  backgroundColor?: string;
  color?: string;

  rupeesLabel?: string;
  rupeesFontSize?: string;
  rupeesFontColor?: string;
  rupeesPlaceholder?: string;

  percentageLabel?: string;
  percentageFontSize?: string;
  percentageFontColor?: string;
  percentagePlaceholder?: string;

  addRowLable?: string;
  addRowFontSize?: string;
  addRowFontColor?: string;
  addRowBorder?: string;
  addRowBorderRadius?: string;
  addRowBgColor?: string;
  addRowPadding?: string;


  itemInputPlaceholder?: string;
  itemInputWidth?: string;
  itemInputTextColor?: string;
  itemInputTextSize?: string;

  itemRowDeletableBgColor?: string;
  itemRowNonDeletableBgColor?: string;
}

const WltCutoffBuySection: React.FC<BuySectionProps> = ({
  mode = "BuyItem",
  label = "",
  labelSize = "",
  labelColor = "",
  placeholder = "Select an Option",
  width = "",
  border = "",
  borderRadius = "",
  backgroundColor = "",
  color = "",

  rupeesLabel = "",
  rupeesFontSize = "",
  rupeesFontColor = "",
  rupeesPlaceholder = "Enter Amount",

  percentageLabel = "",
  percentageFontSize = "",
  percentageFontColor = "",
  percentagePlaceholder = "Enter Amount",

  addRowLable = "+ Add Row",
  addRowFontSize = "",
  addRowFontColor = "",
  addRowBorder = "",
  addRowBorderRadius = "",
  addRowBgColor = "",
  addRowPadding = "",

  itemInputPlaceholder = "Enter Item",
  itemInputWidth = "",
  itemInputTextColor = "",
  itemInputTextSize = "",

  itemRowDeletableBgColor = "",
  itemRowNonDeletableBgColor = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rows, setRows] = useState<number[]>([0]);
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);

  const options: OptionType[] = [
    { value: "item", label: "Item" },
    { value: "amount", label: "Amount" },
    { value: "percentage", label: "Percentage" },
  ];

  const customStyles: StylesConfig<OptionType, false> = {
    option: (provided, state) => ({
      ...provided,
 padding: "10px",
      cursor: "pointer",
      backgroundColor: state.isSelected
        ? "#ffff"
        : state.isFocused
        ? "fffff"
        : "transparent",
      color: state.isSelected ? "#EBA928" : "#333",
      transition: "background-color 0.3s ease",
    }),
  };
  useEffect(() => {
    updateDeleteIcons();
  });

  const addRow = () => {
    const nextId = rows.length > 0 ? Math.max(...rows) + 1 : 0;
    setRows((prev) => [...prev, nextId]);
  };

  const deleteRow = (id: number) => {
    if (rows.length > 1) {
      setRows((prev) => prev.filter((rowId) => rowId !== id));
    }
  };

  const updateDeleteIcons = () => {
    const rowEls =
      containerRef.current?.querySelectorAll<HTMLElement>(".wlt_cutoff_item_new_row") ||
      [];
    rowEls.forEach((rowEl) => {
      const deleteIcon = rowEl.querySelector(".delete-icon") as HTMLElement;
      const nonDeleteIcon = rowEl.querySelector(
        ".wlt_cutoff_non_delete_icon"
      ) as HTMLElement;
      if (rows.length === 1) {
        deleteIcon?.classList.add("d-none");
        nonDeleteIcon?.classList.remove("d-none");
      } else {
        deleteIcon?.classList.remove("d-none");
        nonDeleteIcon?.classList.add("d-none");
      }
    });
  };

  const renderRows = () => {
    return rows.map((id) => (
      <div
        className="row align-items-center wlt_cutoff_item_new_row mb-1"
        key={id}
        style={{
          width: `${itemInputWidth || ""}`,
        }}
      >
        <div className="col-9">
          <input
            style={{
              color: `${itemInputTextColor || ""}`,
              fontSize: `${itemInputTextSize}`,
            }}
            className="form-control"
            type="text"
            name="items"
            placeholder={itemInputPlaceholder || ""}
            required
          />
        </div>
        <div className="col-2">
          <input
            style={{
              color: `${itemInputTextColor || ""}`,
              fontSize: `${itemInputTextSize}`,
            }}
            className="form-control text-center"
            type="number"
            name="quantity"
            placeholder="00"
            required
          />
        </div>
        <div className="col-1">
          <div
            className="wlt_cutoff_buy_item_row_delete delete-icon"
            role="button"
            onClick={() => deleteRow(id)}
            style={{
              backgroundColor: `${itemRowDeletableBgColor || ""}`,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.2754 1.97461V3.09961H20.9004V5.15039H19.7754V19.875C19.7754 20.393 19.6148 20.8441 19.292 21.2314L19.1436 21.3936C18.7215 21.8156 18.217 22.0254 17.625 22.0254H6.375C5.857 22.0254 5.40589 21.8648 5.01855 21.542L4.85645 21.3936C4.43442 20.9715 4.22461 20.467 4.22461 19.875V5.15039H3.09961V3.09961H8.72461V1.97461H15.2754ZM6.27539 19.9746H17.7246V5.15039H6.27539V19.9746ZM15.2754 7.59961V17.5254H13.2246V7.59961H15.2754ZM10.7754 7.59961V17.5254H8.72461V7.59961H10.7754Z"
                fill="white"
                stroke="#EBA928"
                strokeWidth="0.2"
              />
            </svg>
          </div>
          <div
            className="wlt_cutoff_item_row_non_deleteble wlt_cutoff_non_delete_icon d-none"
            style={{
              backgroundColor: `${itemRowNonDeletableBgColor || ""}`,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.2754 1.97461V3.09961H20.9004V5.15039H19.7754V19.875C19.7754 20.393 19.6148 20.8441 19.292 21.2314L19.1436 21.3936C18.7215 21.8156 18.217 22.0254 17.625 22.0254H6.375C5.857 22.0254 5.40589 21.8648 5.01855 21.542L4.85645 21.3936C4.43442 20.9715 4.22461 20.467 4.22461 19.875V5.15039H3.09961V3.09961H8.72461V1.97461H15.2754ZM6.27539 19.9746H17.7246V5.15039H6.27539V19.9746ZM16.3584 9.63672L13.5039 12.4922L13.4336 12.5625L16.3584 15.4873L14.9248 16.9209L12 13.9961L11.9297 14.0664L9.07422 16.9209L7.64062 15.4873L10.4961 12.6328L10.5664 12.5625L7.64062 9.63672L9.07422 8.20312L12 11.1289L12.0703 11.0586L14.9248 8.20312L16.3584 9.63672Z"
                fill="#EFEFEF"
                stroke="#B7B7B7"
                strokeWidth="0.2"
              />
            </svg>
          </div>
        </div>
      </div>
    ));
  };

  const [itemRows, setItemitemRows] = useState<number[]>([0]);


  const addItemRow = () => {
    const nextId = Math.max(...itemRows) + 1;
    setItemitemRows([...itemRows, nextId]);
  };


  const deleteItemRow = (id: number) => {
    if (itemRows.length > 1) {
      setItemitemRows(itemRows.filter((rowId) => rowId !== id));
    }
  };


  useEffect(() => {
    const updateDeleteIcons = () => {
      const rowEls = containerRef.current?.querySelectorAll(".wlt_cutoff_item_new_row");
      rowEls?.forEach((row) => {
        const del = row.querySelector(".delete-icon") as HTMLElement;
        const nonDel = row.querySelector(".wlt_cutoff_non_delete_icon") as HTMLElement;

        if (itemRows.length === 1) {
          del?.classList.add("d-none");
          nonDel?.classList.remove("d-none");
        } else {
          del?.classList.remove("d-none");
          nonDel?.classList.add("d-none");
        }
      });
    };

    updateDeleteIcons();
  }, [itemRows]);

  const renderInputBySelection = () => {
    if (selectedOption?.value === "amount") {
      return (
        <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
          <div className="wlt-cutoff-rupees-input">
            <div className="form-group mb-3">
              <label
                className="form-label"
                style={{
                  fontSize: `${rupeesFontSize || ""}`,
                  color: `${rupeesFontColor || ""}`,
                }}
              >
                {rupeesLabel}
              </label>
              <div className="input-group mb-3">
                <div className="discount_input_line_control amount">
                  <span className="input-group-text border-end-0">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.8903 4.76542C13.3303 5.35132 13.6457 6.03627 13.7968 6.78085H16.2489V8.79627H13.7968C13.3299 11.0961 11.2966 12.8271 8.85904 12.8271H8.60469L13.6024 17.825L12.1774 19.25L5.5 12.5728V10.8117H8.85904C10.1754 10.8117 11.2951 9.97045 11.7102 8.79627H5.5V6.78085H11.7102C11.2951 5.60667 10.1754 4.76542 8.85904 4.76542H5.5V2.75H16.2489V4.76542H12.8903Z"
                        fill="#B7B7B7"
                      />
                    </svg>
                  </span>
                </div>
                <input
                  type="number"
                  name="amount"
                  className="form-control border-start-0"
                  placeholder={rupeesPlaceholder}
                  required
                />
              </div>
            </div>
          </div>
        </div>
      );
    } else if (selectedOption?.value === "percentage") {
      return (
        <>
          <div className="wlt-cutoff-discount-input">
            <div className="form-group mb-3">
              <label
                className="form-label"
                style={{
                  fontSize: `${percentageFontSize || ""}`,
                  color: `${percentageFontColor || ""}`,
                }}
              >
                {percentageLabel}
              </label>
              <div className="input-group mb-3">
                <input
                  type="number"
                  name="discount"
                  className="form-control border-end-0"
                  placeholder={percentagePlaceholder}
                  required
                />
                <div className="discount_input_line_control percentage">
                  <span className="input-group-text border-start-0">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.87484 10.0833C5.98873 10.0833 5.23248 9.7701 4.60609 9.14371C3.9797 8.51732 3.6665 7.76107 3.6665 6.87496C3.6665 5.98885 3.9797 5.2326 4.60609 4.60621C5.23248 3.97982 5.98873 3.66663 6.87484 3.66663C7.76095 3.66663 8.5172 3.97982 9.14359 4.60621C9.76998 5.2326 10.0832 5.98885 10.0832 6.87496C10.0832 7.76107 9.76998 8.51732 9.14359 9.14371C8.5172 9.7701 7.76095 10.0833 6.87484 10.0833ZM6.87484 8.24996C7.25678 8.24996 7.58143 8.11628 7.8488 7.84892C8.11616 7.58156 8.24984 7.2569 8.24984 6.87496C8.24984 6.49302 8.11616 6.16836 7.8488 5.901C7.58143 5.63364 7.25678 5.49996 6.87484 5.49996C6.49289 5.49996 6.16824 5.63364 5.90088 5.901C5.63352 6.16836 5.49984 6.49302 5.49984 6.87496C5.49984 7.2569 5.63352 7.58156 5.90088 7.84892C6.16824 8.11628 6.49289 8.24996 6.87484 8.24996ZM15.1248 18.3333C14.2387 18.3333 13.4825 18.0201 12.8561 17.3937C12.2297 16.7673 11.9165 16.0111 11.9165 15.125C11.9165 14.2388 12.2297 13.4826 12.8561 12.8562C13.4825 12.2298 14.2387 11.9166 15.1248 11.9166C16.0109 11.9166 16.7672 12.2298 17.3936 12.8562C18.02 13.4826 18.3332 14.2388 18.3332 15.125C18.3332 16.0111 18.02 16.7673 17.3936 17.3937C16.7672 18.0201 16.0109 18.3333 15.1248 18.3333ZM15.1248 16.5C15.5068 16.5 15.8314 16.3663 16.0988 16.0989C16.3662 15.8316 16.4998 15.5069 16.4998 15.125C16.4998 14.743 16.3662 14.4184 16.0988 14.151C15.8314 13.8836 15.5068 13.75 15.1248 13.75C14.7429 13.75 14.4182 13.8836 14.1509 14.151C13.8835 14.4184 13.7498 14.743 13.7498 15.125C13.7498 15.5069 13.8835 15.8316 14.1509 16.0989C14.4182 16.3663 14.7429 16.5 15.1248 16.5ZM4.94984 18.3333L3.6665 17.05L17.0498 3.66663L18.3332 4.94996L4.94984 18.3333Z"
                        fill="#B7B7B7"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      );
    }
    return null;
  };

  return (
    <>
      <label
        className="form-label"
        style={{
          fontSize: `${labelSize || ""}`,
          color: `${labelColor || ""}`,
        }}
      >
        {label || ""}
      </label>

      {mode === "BuyItem" && (
        <div
          className="wlt_cutoff_buy"
          style={{
            width: `${width || ""}`,
            border: `${border || ""}`,
            borderRadius: `${borderRadius || ""}`,
            backgroundColor: `${backgroundColor || ""}`,
            color: `${color || ""}`,
          }}
        >
          <div className="form-group">
            <div className="offer-buy-section mb-2">
              <Select<OptionType>
                id="dropdown_select"
                options={options}
                styles={customStyles}
                value={selectedOption}
                placeholder={placeholder || ""}
                classNamePrefix="custom-select"
                onChange={(e) => setSelectedOption(e)}
              />
            </div>
          </div>

          {selectedOption?.value === "item" && (
            <>
              <div
                className="item_container container"
                id="buy-item-container"
                ref={containerRef}
              >
                {renderRows()}
                <button
                  type="button"
                  id="add_row_button"
                  onClick={addRow}
                  style={{
                    fontSize: `${addRowFontSize || ""}`,
                    color: `${addRowFontColor || ""}`,
                    backgroundColor: `${addRowBgColor || ""}`,
                    border: `${addRowBorder || ""}`,
                    padding: `${addRowPadding || ""}`,
                    borderRadius: `${addRowBorderRadius || ""}`,
                  }}
                >
                  {addRowLable}
                </button>
              </div>
            </>
          )}

          {renderInputBySelection()}
        </div>
      )}

      
      {mode === "Item" && (
        <div
          className="wlt_cutoff_buy"
          style={{
            width: `${width || ""}`,
            border: `${border || ""}`,
            borderRadius: `${borderRadius || ""}`,
            backgroundColor: `${backgroundColor || ""}`,
            color: `${color || ""}`,
          }}
        >
          <div className="form-group">
            <div className="item-container " ref={containerRef}>
              {itemRows.map((id) => (
                <div
                  className="row g-1 align-items-center wlt_cutoff_item_new_row mb-1"
                  key={id}
                  style={{
                    width: `${itemInputWidth || ""}`,
                  }}
                >
                  <div className="col-9">
                    <input
                      style={{
                        color: `${itemInputTextColor || ""}`,
                        fontSize: `${itemInputTextSize}`,
                      }}
                      className="form-control"
                      type="text"
                      name="items"
                      placeholder={itemInputPlaceholder || ""}
                      required
                    />
                  </div>
                  <div className="col-2">
                    <input
                      style={{
                        color: `${itemInputTextColor || ""}`,
                        fontSize: `${itemInputTextSize}`,
                      }}
                      className="form-control text-center"
                      type="number"
                      name="quantity"
                      placeholder="00"
                      required
                    />
                  </div>
                  <div className="col-1">
                    <div
                      className="wlt_cutoff_buy_item_row_delete delete-icon"
                      role="button"
                      onClick={() => deleteItemRow(id)}
                      style={{
                        backgroundColor: `${itemRowDeletableBgColor || ""}`,
                      }}
                    >
                      <svg
                        width="18"
                        height="22"
                        viewBox="0 0 18 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12.2754 0.974609V2.09961H17.9004V4.15039H16.7754V18.875C16.7754 19.393 16.6148 19.8441 16.292 20.2314L16.1436 20.3936C15.7215 20.8156 15.217 21.0254 14.625 21.0254H3.375C2.857 21.0254 2.40589 20.8648 2.01855 20.542L1.85645 20.3936C1.43442 19.9715 1.22461 19.467 1.22461 18.875V4.15039H0.0996094V2.09961H5.72461V0.974609H12.2754ZM3.27539 18.9746H14.7246V4.15039H3.27539V18.9746ZM12.2754 6.59961V16.5254H10.2246V6.59961H12.2754ZM7.77539 6.59961V16.5254H5.72461V6.59961H7.77539Z"
                          fill="white"
                          stroke="#EBA928"
                          stroke-width="0.2"
                        />
                      </svg>
                    </div>
                    <div
                      className="wlt_cutoff_item_row_non_deleteble wlt_cutoff_non_delete_icon d-none"
                      style={{
                        backgroundColor: `${itemRowNonDeletableBgColor || ""}`,
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.2754 1.97461V3.09961H20.9004V5.15039H19.7754V19.875C19.7754 20.393 19.6148 20.8441 19.292 21.2314L19.1436 21.3936C18.7215 21.8156 18.217 22.0254 17.625 22.0254H6.375C5.857 22.0254 5.40589 21.8648 5.01855 21.542L4.85645 21.3936C4.43442 20.9715 4.22461 20.467 4.22461 19.875V5.15039H3.09961V3.09961H8.72461V1.97461H15.2754ZM6.27539 19.9746H17.7246V5.15039H6.27539V19.9746ZM16.3584 9.63672L13.5039 12.4922L13.4336 12.5625L16.3584 15.4873L14.9248 16.9209L12 13.9961L11.9297 14.0664L9.07422 16.9209L7.64062 15.4873L10.4961 12.6328L10.5664 12.5625L7.64062 9.63672L9.07422 8.20312L12 11.1289L12.0703 11.0586L14.9248 8.20312L16.3584 9.63672Z"
                          fill="#EFEFEF"
                          stroke="#B7B7B7"
                          strokeWidth="0.2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                id="add_row_button"
                onClick={addItemRow}
                style={{
                  fontSize: `${addRowFontSize || ""}`,
                  color: `${addRowFontColor || ""}`,
                  backgroundColor: `${addRowBgColor || ""}`,
                  border: `${addRowBorder || ""}`,
                  padding: `${addRowPadding || ""}`,
                  borderRadius: `${addRowBorderRadius || ""}`,
                }}
              >
                {addRowLable}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WltCutoffBuySection;
