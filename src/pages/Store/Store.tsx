import WltCutoffBuySection from "../../component/organisms/Buyitem";
import WltcutoffDisplayTime from "../../component/atoms/DisplayTime";
import WltCutoffStoreTime from "../../component/organisms/StoreTime";


const Store = () => {
  return (
    <>
      <div className="bg-white p-2">
        <WltCutoffStoreTime />
        <WltcutoffDisplayTime className="m-3" />
        <div className="d-flex gap-3">
          <WltCutoffBuySection label="Item" mode="Item" />
          <WltCutoffBuySection label="Item Buy"  mode="BuyItem"  />
        </div>
      </div>
    </>
  );
};

export default Store;
