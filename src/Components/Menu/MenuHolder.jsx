import React, { useState } from "react";
import MenuCard from "./MenuCard";
import styles from "./MenuHolder.module.css";
const MenuHolder = () => {
    const sampleMenu = [
        {
            itemName: "Dal Tadka",
            price: 100,
            description:
                "Rich and creamy lentils cooked with traditional spices.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Paneer Butter Masala",
            price: 150,
            description: "Soft paneer cubes in a creamy tomato-based curry.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Veg Biryani",
            price: 200,
            description:
                "Aromatic basmati rice cooked with fresh vegetables and spices.",
            isLunch: true,
            isDinner: false,
        },
        {
            itemName: "Gulab Jamun",
            price: 50,
            description:
                "Soft, sweet, and delicious traditional Indian dessert.",
            isLunch: false,
            isDinner: true,
        },
        {
            itemName: "Rasgulla",
            price: 60,
            description: "Syrupy and spongy Indian sweet made of chenna.",
            isLunch: false,
            isDinner: true,
        },
        {
            itemName: "Aloo Gobi",
            price: 120,
            description:
                "A comforting mix of potatoes and cauliflower, cooked with aromatic spices.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Vegetable Pulao",
            price: 140,
            description:
                "Flavored basmati rice cooked with fresh seasonal vegetables and spices.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Rajma Chawal",
            price: 130,
            description:
                "Kidney beans in a spiced gravy served with steamed rice.",
            isLunch: true,
            isDinner: false,
        },
        {
            itemName: "Baingan Bharta",
            price: 110,
            description:
                "Smoky mashed eggplant cooked with onions, tomatoes, and spices.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Kadhi Pakora",
            price: 120,
            description:
                "Gram flour fritters cooked in a tangy yogurt-based curry.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Mix Veg Curry",
            price: 130,
            description:
                "A delightful mix of fresh vegetables in a rich gravy.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Malai Kofta",
            price: 160,
            description:
                "Rich and creamy curry with fried vegetable and paneer balls.",
            isLunch: false,
            isDinner: true,
        },
        {
            itemName: "Jeera Rice",
            price: 90,
            description:
                "Basmati rice tempered with cumin seeds and clarified butter.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Tawa Roti",
            price: 10,
            description: "Soft whole wheat flatbread cooked on a griddle.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Naan",
            price: 30,
            description: "Leavened flatbread cooked in a clay oven.",
            isLunch: false,
            isDinner: true,
        },
        {
            itemName: "Pulao with Raita",
            price: 140,
            description:
                "Aromatic rice served with a side of yogurt-based dip.",
            isLunch: true,
            isDinner: false,
        },
        {
            itemName: "Masala Dosa",
            price: 100,
            description:
                "Crispy rice crepes stuffed with spiced potato filling.",
            isLunch: false,
            isDinner: true,
        },
        {
            itemName: "Palak Paneer",
            price: 150,
            description: "Paneer cubes cooked in a creamy spinach gravy.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Roti-Sabzi Combo",
            price: 110,
            description:
                "Choice of dry vegetable preparation served with rotis.",
            isLunch: true,
            isDinner: true,
        },
        {
            itemName: "Gajar ka Halwa",
            price: 90,
            description:
                "Carrot-based sweet dessert topped with nuts and clarified butter.",
            isLunch: false,
            isDinner: true,
        },
    ];

    // State to toggle between Lunch and Dinner menus
    const [isLunchMenu, setIsLunchMenu] = useState(true);

    // Filter menu based on the current choice (lunch or dinner)
    const filteredMenu = sampleMenu.filter((item) =>
        isLunchMenu ? item.isLunch : item.isDinner
    );

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>Tiffin Provider Menu</h1>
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
