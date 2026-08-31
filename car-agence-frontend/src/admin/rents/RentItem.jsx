import React from "react";
import axiosClient from "../../Contextt/axiosClient";
import "../rents/rents.css";
import { IMAGE_BASE_URL } from "../../config";

const RentItem = ({ rent }) => {
  const downloadRent = async (id, firstname) => {
    try {
      const { data } = await axiosClient.get(`/rents/${id}/download-rent`, {
        responseType: "blob",
      });

      const file = new Blob([data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);
      window.open(fileURL);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <tr>
      <td>{rent.id}</td>
      <td>
        <img
          className="rent-img"
          src={`${IMAGE_BASE_URL}/${rent.img}`}
          loading="lazy"
          alt="rent"
        />
      </td>
      <td>{rent.brand}</td>
      <td>{rent.model}</td>
      <td>{rent.price}</td>
      <td>{rent.rental_date}</td>
      <td>{rent.return_date}</td>
      <td>
        <button
          className="download-btn"
          onClick={() => downloadRent(rent.id, rent.firstname)}
          title="Download"
        >
          <i className="ri-download-cloud-fill"></i>
        </button>
      </td>
    </tr>
  );
};

export default RentItem;
