import React from "react";
import styles from "./MenuCard.module.css";
const MenuCard = ({ menu }) => {
    // console.log("menu card file, ", menu);

    return (
        <div className={styles.container}>
            {menu.map((item, index) => (
                <div key={index} className={styles.card}>
                    {item.dishImageUrl && (
                        <img
                            src={item?.dishImageUrl}
                            alt={item.dishName}
                            style={{
                                width: "100%",
                                height: "200px",
                                objectFit: "cover",
                            }}
                        />
                    )}
                    <div className={styles.details}>
                        <h3 className={styles.title}>{item.dishName}</h3>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MenuCard;
