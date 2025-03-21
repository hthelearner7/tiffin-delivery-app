import React, { useState } from "react";
import MenuCard from "./MenuCard";
import styles from "./MenuHolder.module.css";

const MenuHolder = ({ menu, address, restaurantName }) => {
    // State to toggle between Lunch and Dinner menus
    const [isLunchMenu, setIsLunchMenu] = useState(true);

    // Extract lunch and dinner arrays from the menu object
    const lunchMenu = menu?.lunch || [];
    const dinnerMenu = menu?.dinner || [];

    // Filter menu based on the current choice (lunch or dinner)
    const filteredMenu = isLunchMenu ? lunchMenu : dinnerMenu;

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>{restaurantName}'s Menu</h1>
                <div style={{ color: "#4b3832" }}>Address: {address}</div>
                <p className={styles.subtitle}>
                    Explore our delicious offerings!
                </p>
                <div className={styles.toggleContainer}>
                    <button
                        className={styles.toggleButton}
                        style={{
                            backgroundColor: isLunchMenu ? "orange" : "#ddd",
                            fontWeight: isLunchMenu ? "bold" : "normal",
                            fontSize: isLunchMenu ? "19px" : "16px",
                        }}
                        onClick={() => setIsLunchMenu(true)}
                    >
                        Lunch Menu
                    </button>
                    <button
                        className={styles.toggleButton}
                        style={{
                            backgroundColor: !isLunchMenu ? "orange" : "#ddd",
                            fontWeight: !isLunchMenu ? "bold" : "normal",
                            fontSize: !isLunchMenu ? "19px" : "16px",
                        }}
                        onClick={() => setIsLunchMenu(false)}
                    >
                        Dinner Menu
                    </button>
                </div>
            </header>
            <main className={styles.main}>
                {filteredMenu.length > 0 ? (
                    <MenuCard menu={filteredMenu} />
                ) : (
                    <p className={styles.emptyMessage}>
                        No items available for this menu.
                    </p>
                )}
            </main>
        </div>
    );
};

export default MenuHolder;
