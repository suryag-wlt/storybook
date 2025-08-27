import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Wlt_Cutoff_Homepage_Layout from "./pages/home/Wlt_Cutoff_Homepage_Layout";
import Dashborad from "./pages/Dashborad/Dashborad";
import Offer from "./pages/Offer/Offer";
import RatingReview from "./pages/RatingReview/RatingReview";
import Chat from "./pages/Chat";
import Store from "./pages/Store/Store";
import Subscribers from "./pages/Subscribers/Subscribers";

function App() {
  return (
    <>
     <BrowserRouter>
  <Routes>
    <Route path="/" element={<Wlt_Cutoff_Homepage_Layout><Dashborad /></Wlt_Cutoff_Homepage_Layout>} />
    <Route path="/chat" element={<Wlt_Cutoff_Homepage_Layout><Chat /></Wlt_Cutoff_Homepage_Layout>} />
    <Route path="/offer" element={<Wlt_Cutoff_Homepage_Layout><Offer /></Wlt_Cutoff_Homepage_Layout>} />
    <Route path="/ratingreview" element={<Wlt_Cutoff_Homepage_Layout><RatingReview /></Wlt_Cutoff_Homepage_Layout>} />
    <Route path="/store" element={<Wlt_Cutoff_Homepage_Layout><Store /></Wlt_Cutoff_Homepage_Layout>} />
    <Route path="/subscribers" element={<Wlt_Cutoff_Homepage_Layout><Subscribers /></Wlt_Cutoff_Homepage_Layout>} />
  </Routes>
</BrowserRouter>

    </>
  );
}

export default App;
