import React from "react";

const MenuCard = ({ menu }) => {
  return (
    <div style={styles.container}>
      {menu.map((item, index) => (
        <div key={index} style={styles.card}>
          {/* {item.imageUrl && (
            <img src={item.imageUrl} alt={item.itemName} style={styles.image} />
          )} */}
          <div style={styles.details}>
            <h3 style={styles.title}>{item.itemName}</h3>
            <p style={styles.description}>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// CSS-in-JS styles for the menu card
const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    width: "300px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s",
  },
  cardHover: {
    transform: "scale(1.05)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  details: {
    padding: "15px",
  },
  title: {
    fontSize: "18px",
    margin: "0 0 10px",
  },
  description: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "15px",
  },
  
};

export default MenuCard;
