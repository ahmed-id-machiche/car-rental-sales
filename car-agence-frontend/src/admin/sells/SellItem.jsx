import React from "react";
import axiosClient from "../../Contextt/axiosClient";
import { IMAGE_BASE_URL } from "../../config";
import "../rents/rentitem.css"; // Reuse rent styles or create sells.css if you prefer

const SellItem = ({ sell }) => {
  const downloadSell = async (id, firstname) => {
    try {
      const { data } = await axiosClient.get(`/sells/${id}/download-sell`, {
        responseType: "blob",
      });

      const file = new Blob([data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);
      window.open(fileURL);
    } catch (e) {
      console.error("Error downloading sell invoice:", e);
    }
  };

  return (
    <tr>
      <td>{sell.id}</td>
      <td>
        <img
          className="rent-img"
          src={`${IMAGE_BASE_URL}/${sell.img}`}
          loading="lazy"
          alt="sell"
        />
      </td>
      <td>{sell.brand}</td>
      <td>{sell.price}</td>
      <td>{sell.firstname}</td>
      <td>{sell.telephone}</td>
      <td>{sell.sold_at}</td>
      <td>{sell.price}</td>
      <td>
        <button
          className="download-btn"
          onClick={() => downloadSell(sell.id, sell.firstname)}
          title="Download"
        >
          <i className="ri-download-cloud-fill"></i>
        </button>
      </td>
    </tr>
  );
};

export default SellItem;
