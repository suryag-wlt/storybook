import WltCouponTable from "../../tableComponent/couponTable";
import Wlttable from "../../tableComponent/expandedTable"
import userData from "../../tableComponent/userData.json";
const RatingReview = () => {
  return (
    <>
    <div>
      <Wlttable data={userData} />
      <WltCouponTable data={userData} />
    </div>
      
    </>
  )
}

export default RatingReview

