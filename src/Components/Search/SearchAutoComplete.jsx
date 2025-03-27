import { useEffect, useState } from "react";
import styles from "./SearchAutoComplete.module.css";

function SearchAutoComplete({
    serviceProviders,
    filteredProviders,
    setFilteredProviders,
    handleFilter,
}) {
    const [searchText, setSearchText] = useState("");
    const [options, setOptions] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    const handleChange = () => {
        if (searchText.trim() === "") {
            setOptions([]);
            setShowDropdown(false);
            return;
        }
        setShowDropdown(true);
        setOptions(
            serviceProviders.filter(
                (user) =>
                    user.name
                        .toLowerCase()
                        .includes(searchText.toLowerCase()) ||
                    user.restaurantName
                        .toLowerCase()
                        .includes(searchText.toLowerCase())
            )
        );
    };

    const handleSearchFiltering = () => {
        if (searchText.trim() === "") return;
        setFilteredProviders(
            filteredProviders.filter((p) => p.name === searchText)
        );
        setShowDropdown(false);
    };

    useEffect(() => {
        handleChange();
        handleFilter();
    }, [searchText]);

    return (
        <div className={styles.container}>
            <div className={styles.searchBox}>
                <input
                    id="search-tiffins"
                    type="text"
                    placeholder="Search service providers..."
                    className={styles.input}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
                <button
                    className={styles.button}
                    onClick={handleSearchFiltering}
                >
                    Search
                </button>
                <button
                    className={styles.button}
                    style={{ backgroundColor: "#3b3b3b" }}
                    onClick={() => setSearchText("")}
                >
                    Clear
                </button>
            </div>

            {showDropdown && options.length > 0 && (
                <ul className={styles.suggestions}>
                    {options.map((t) => (
                        <li
                            key={t.name}
                            className={styles.suggestionItem}
                            onClick={(e) => {
                                setSearchText(t?.name);
                            }}
                            style={{
                                textDecoration: "none",
                                listStyleType: "none",
                            }}
                        >
                            <p>
                                <strong>Service Provider:</strong> {t.name}
                            </p>
                            <p>
                                <strong>Rating:</strong> {t.avgRating}
                            </p>
                            <p>
                                <strong>Restaurant:</strong> {t.restaurantName}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default SearchAutoComplete;
