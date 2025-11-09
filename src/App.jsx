// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import LoginPage from "./views/LoginPage.jsx";
// import HomePage from "./views/HomePage.jsx";
// import AddProductPage from "./views/AddProductPage.jsx";
// import EditProductPage from "./views/EditProductPage.jsx";
// import DetailPage from "./views/DetailPage.jsx";
// import BaseLayout from "./views/BaseLayout.jsx";
// import AddStaffPage from "./views/AddStaffPage.jsx"; // ✅ import baru

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<LoginPage />} />
//         <Route element={<BaseLayout />}>
//           <Route index element={<HomePage />} />
//           <Route path="add" element={<AddProductPage />} />
//           <Route path="edit/:id" element={<EditProductPage />} />
//           <Route path="detail/:id" element={<DetailPage />} />
//           <Route path="add-staff" element={<AddStaffPage />} /> {/* ✅ route baru */}
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./views/LoginPage.jsx";
import HomePage from "./views/HomePage.jsx";
import AddProductPage from "./views/AddProductPage.jsx";
import EditProductPage from "./views/EditProductPage.jsx";
import DetailPage from "./views/DetailPage.jsx";
import BaseLayout from "./views/BaseLayout.jsx";
import AddStaffPage from "./views/AddStaffPage.jsx"; 
import UploadImagePage from "./views/UploadImagePage.jsx"; 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/login" element={<LoginPage />} />

      
        <Route element={<BaseLayout />}>
          <Route index element={<HomePage />} />
          <Route path="add" element={<AddProductPage />} />
          <Route path="edit/:id" element={<EditProductPage />} />
          <Route path="detail/:id" element={<DetailPage />} />
          <Route path="add-staff" element={<AddStaffPage />} /> 
          <Route path="upload-image/:id" element={<UploadImagePage />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
