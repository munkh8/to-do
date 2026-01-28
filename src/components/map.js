import React from 'react'
import ('./Map.css')

function Map () {
  return (
    <div id="map-container">
      <h1 id="Destination of Our Agency">Destination of Our Agency</h1>
      <p>Pack your bags and get ready!</p>
      
      <div
        style={{ width: "380px", padding: "10px", borderRadius: "10px",
          backgroundColor: "#F7F5F0", display: "flex", justifyContent: "space-between",
          alignItems: "center" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "20" }}>
          <div style={{ margin: 0, padding: 0 }}>**ddhhstar square**</div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src="pin.svg" alt="" height="14px" width="14px" />
            <p style={{ margin: "0" }}>**ddhhstar**</p>
          </div>
        </div>
        <div>
        {/* I cannot transcribe the content inside this div perfectly */}
        </div>
        
        <div
          style={{ width: "80px", height: "80px", borderRadius: "10px",
            backgroundColor: "white", display: "flex", justifyContent: "center",
            alignItems: "center", fontSize: 14, fontWeight: 500 }}
        >
          DAY 3
        </div>
        
      </div>
      
    </div>
  )
}

export default Map;