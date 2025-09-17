// src/App.jsx
import React from "react";
import Header from "./components/Header.jsx";
import CatalogSlider from "./components/CatalogoSlider.jsx";

// Array con las rutas de tus imágenes
const catalogImages = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
   "/images/image5.jpg",
    "/images/image6.jpg",
     "/images/image7.jpg",
      "/images/image8.jpg",
       "/images/image9.jpg",
        "/images/image10.jpg",
         "/images/image11.jpg",
          "/images/image12.jpg",
           "/images/image13.jpg",
            "/images/image14.jpg",
             "/images/image15.jpg",
              "/images/image16.jpg",
               "/images/image17.jpg",
                "/images/image18.jpg",
                 "/images/image19.jpg",
                  "/images/image20.jpg",
                   "/images/image21.jpg"
];
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header></Header>     
      <CatalogSlider images={catalogImages} />
    </div>
  );
}
