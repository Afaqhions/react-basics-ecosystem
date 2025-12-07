import React from "react";

const CardData = ({ data }) => {
  return (
    <>
      {data.map((d) => (
        <div key={d.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <div>Name : {d.name}</div>
          <div>Age : {d.age}</div>
          <div>Gender : {d.gender}</div>
        </div>
      ))}
    </>
  );
};

export default CardData;
