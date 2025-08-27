import { useState } from "react";
import { ICON } from "../../assets";
import WltButton from "../../component/atoms/WltButton/Button";
import WltInput from "../../component/atoms/WltInput";
import WltLabel from "../../component/atoms/WltLabel";
import WltSelect from "../../component/atoms/WltSelect";
import WltCutoffBuySection from "../../component/organisms/Buyitem";
import WltCopyInput from "../../component/molecules/Copyinput";
import WltDatePicker from "../../component/atoms/DatePicker";
import WltCutOffTagInput from "../../component/molecules/MyTags";
import WltTimePicker from "../../component/molecules/TimePicker";
import WltCutoffDrapandDropImgUpload from "../../component/organisms/ImageFields/Drag&Drop_Image";
import WltCutoffSingleImageUpload from "../../component/organisms/ImageFields/Image";
import WltCutoffMultiImageUpload from "../../component/organisms/ImageFields/Multi-Image";
import WltCutoffSelectedImageUploader from "../../component/organisms/ImageFields/Selected_Image";
import WltInputField from "../../component/molecules/WltInputField";

const WltchatPage = () => {
  const [status, setStatus] = useState("");

  return (
    <>
      <div className="container-fluid bg-white p-4">
        <div className="row row-cols-sm-12 row-cols-lg-4">
          <div className="col">
            <WltLabel title="Label" />
            <WltInput type="text" />
          </div>
          <div className="col">
            <WltInputField
              title="Discount Input"
              suffixIcon={<ICON.percentage />}
            />
          </div>
          <div className="col">
            <WltDatePicker label="Date Picker" onChange={() => {}} />
          </div>
          <div className="col">
            <WltInputField title="Rupees Input" prefixIcon={<ICON.rupees />} />
          </div>
          <div className="col">
            <WltInputField title="Disabled Input" disabled />
          </div>
          <div className="col">
            <WltInputField title="Phone No." prefixIcon="+91" />
          </div>
          <div className="col">
            <WltInputField
              title="Applicable Discount"
              prefixIcon={<ICON.percentage />}
            />
          </div>

          <div className="col">
            <WltInputField title="Location" prefixIcon={<ICON.location />} />
          </div>
          <div className="col">
            <WltInputField
              title="Password"
              type="password"
              placeholder="Enter Password"
            />
          </div>
          <div className="col">
            <WltInputField
              title="Confirm Password"
              type="password"
              placeholder="Enter Confirm Password"
            />
          </div>
          <div className="col">
            <WltCutOffTagInput />
          </div>
          <div className="col">
            <WltCopyInput />
          </div>
          <div className="col">
            <WltTimePicker label="Time Picker" onChange={() => {}} />
          </div>
          <div className="col">
            <WltSelect
              label="Status"
              onChange={(val) => setStatus(String(val))}
              name="status"
              value={status}
              options={[
                { label: "Active", value: "active" },
                { label: "Inactive", value: "inactive" },
                { label: "Draft", value: "draft" },
              ]}
            />
          </div>
        </div>

        <div className="row row-cols-lg-3">
          <div className="col">
            <WltCutoffSingleImageUpload />
          </div>
          <div className="col">
            <WltCutoffMultiImageUpload />
          </div>
          <div className="col">
            <WltCutoffSelectedImageUploader id="" />
          </div>
          <div className="col-lg-6">
            <WltCutoffDrapandDropImgUpload />
          </div>
          <div className="col-lg-4">
            <WltCutoffBuySection label="BuyItem" />
          </div>
        </div>
      </div>

      <div className="ms-3 mt-2">
        <WltButton
          className="wlt-primary"
          onClick={() => {}}
          buttonText="send"
        />
        <WltButton
          className="wlt-primary ms-2"
          onClick={() => {}}
          icon={<ICON.send className="edit-icon" />}
          buttonText="send coupen"
        />
        <WltButton
          className="wlt-btn-round ms-2"
          onClick={() => {}}
          icon={<ICON.pencil className="pencil-icon" />}
        />

        <WltButton
          className="wlt-border-none  ms-2"
          onClick={() => {}}
          icon={<ICON.pencil className="pencil2-icon me-2" />}
          buttonText="Edit"
        />

        <WltButton
          className="wlt-secondary mx-2"
          buttonText="Cancel"
          onClick={() => {}}
        />
        <WltButton
          className="wlt-primary-border"
          badgeValue={60}
          buttonText="new add badge"
        />
      </div>

      
    </>
  );
};

export default WltchatPage;
