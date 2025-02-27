import React from "react";
import styles from "./MenuCard.module.css";
const MenuCard = ({ menu }) => {
    return (
        <div className={styles.container}>
            {menu.map((item, index) => (
                <div key={index} className={styles.card}>
                    {/* {item.imageUrl && (
            <img src={item.imageUrl} alt={item.itemName} style={styles.image} />
          )} */}
                    <div className={styles.details}>
                        <h3 className={styles.title}>{item.itemName}</h3>
                        <p className={styles.description}>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MenuCard;
