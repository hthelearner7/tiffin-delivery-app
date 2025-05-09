import React, { useEffect, useState } from "react";
import { callDeliveryDashboardDataApi } from "../../services/deliveryPartnerService";
import { useDispatch, useSelector } from "react-redux";

import { Table, Icon, Button } from "semantic-ui-react";
import styles from "./DeliveryDashboard.module.css";

const DeliveryPartnerDashboard = () => {
    const dispatch = useDispatch();
    const { restaurantPickUpDetails, customerDropOffDetails } = useSelector(
        (state) => state.deliveryData
    );

    console.log(useSelector((state) => state.deliveryData));

    console.log("restaurantPickUpDetails", restaurantPickUpDetails);
    console.log("customerDropOffDetails", customerDropOffDetails);

    const [expandedPickUps, setExpandedPickUps] = useState([]);
    const [expandedDropOffs, setExpandedDropOffs] = useState([]);

    const togglePickUp = (index) => {
        setExpandedPickUps((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    const toggleDropOff = (index) => {
        setExpandedDropOffs((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    useEffect(() => {
        callDeliveryDashboardDataApi(dispatch);
    }, []);

    return (
        <div className={styles.container}>
            <h2>Pick Up Details</h2>
            <Table celled striped>
                <Table.Header>
                    <Table.Row>
                        <Table.HeaderCell>Restaurant</Table.HeaderCell>
                        <Table.HeaderCell>Quantity</Table.HeaderCell>
                        <Table.HeaderCell>Address</Table.HeaderCell>
                        <Table.HeaderCell>More</Table.HeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {restaurantPickUpDetails?.map((detail, idx) => (
                        <>
                            <Table.Row key={idx}>
                                <Table.Cell>{detail.restaurantName}</Table.Cell>
                                <Table.Cell>{detail.tiffins.length}</Table.Cell>
                                <Table.Cell>{detail.address}</Table.Cell>
                                <Table.Cell>
                                    <Button
                                        icon
                                        onClick={() => togglePickUp(idx)}
                                        color="blue"
                                        size="tiny"
                                    >
                                        <Icon
                                            name={
                                                expandedPickUps.includes(idx)
                                                    ? "chevron up"
                                                    : "chevron down"
                                            }
                                        />
                                    </Button>
                                </Table.Cell>
                            </Table.Row>
                            {expandedPickUps.includes(idx) && (
                                <Table.Row>
                                    <Table.Cell colSpan="4">
                                        <strong>Tiffin IDs:</strong>{" "}
                                        {detail?.tiffins.join(", ")}
                                    </Table.Cell>
                                </Table.Row>
                            )}
                        </>
                    ))}
                </Table.Body>
            </Table>

            <h2>Drop Off Details</h2>
            <Table celled striped>
                <Table.Header>
                    <Table.Row>
                        <Table.HeaderCell>Customer</Table.HeaderCell>
                        <Table.HeaderCell>Quantity</Table.HeaderCell>
                        <Table.HeaderCell>Address</Table.HeaderCell>
                        <Table.HeaderCell>More</Table.HeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {customerDropOffDetails?.map((detail, idx) => {
                        console.log("cthis", detail?.tiffins);
                        console.log("cthat", detail);
                        return (
                            <>
                                <Table.Row key={idx}>
                                    <Table.Cell>
                                        {detail.customerName}
                                    </Table.Cell>
                                    <Table.Cell>
                                        {detail.tiffins.length}
                                    </Table.Cell>
                                    <Table.Cell>{detail.address}</Table.Cell>
                                    <Table.Cell>
                                        <Button
                                            icon
                                            onClick={() => toggleDropOff(idx)}
                                            color="green"
                                            size="tiny"
                                        >
                                            <Icon
                                                name={
                                                    expandedDropOffs.includes(
                                                        idx
                                                    )
                                                        ? "chevron up"
                                                        : "chevron down"
                                                }
                                            />
                                        </Button>
                                    </Table.Cell>
                                </Table.Row>
                                {expandedDropOffs.includes(idx) && (
                                    <Table.Row>
                                        <Table.Cell colSpan="4">
                                            <strong>
                                                Tiffin IDs & Restaurants:
                                            </strong>
                                            <ul>
                                                {detail?.tiffins?.map(
                                                    (tiffin, i) => (
                                                        <li key={i}>
                                                            ID: {tiffin.id},
                                                            Restaurant:{" "}
                                                            {
                                                                tiffin.fromRestaurantName
                                                            }
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </Table.Cell>
                                    </Table.Row>
                                )}
                            </>
                        );
                    })}
                </Table.Body>
            </Table>
        </div>
    );
};

export default DeliveryPartnerDashboard;
