import { ICON } from "../../assets";
import WltButton from "../../component/atoms/WltButton/Button";
import WltInputField from "../../component/molecules/WltInputField";
import WltInput from "../../component/atoms/WltInput";
import WltLabel from "../../component/atoms/WltLabel";
const  WltComponentTesting = () => {
  return (
    <>
      <div className="container">
        <div className="row ">
          <div className="col  col-lg-4 col-sm-12">
            <WltLabel title="Label" />
            <WltInput type="text" />{" "}
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField title="Name" prefixIcon={<ICON.pencil />} />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField title="Name" prefixText={<ICON.pencil />} />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField title="Name" suffixIcon={<ICON.pencil />} />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField title="Name" suffixIcon={<ICON.pencil />} />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField title="Name" suffixText={<ICON.pencil />} />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField
              title="Password"
              type="password"
              placeholder="Enter Password"
            />
          </div>
          <div className="col  col-lg-4 col-sm-12">
            <WltInputField
              title="Confirm Password"
              placeholder="Enter Confirm Password"
            />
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

export default WltComponentTesting;
