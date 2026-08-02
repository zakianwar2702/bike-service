import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Billing.css";

export default function Billing() {

    const [bills, setBills] = useState([]);

    useEffect(() => {

        API.get("billing/")
            .then((res) => {
                setBills(res.data);
            })
            .catch((err) => {
                console.log(
                    "Billing Error:",
                    err.response?.data || err.message
                );

            });

    }, []);

    return (

        <div className="billing-container">

            <h1>Billing</h1>

            <div className="bill-grid">

                {bills.length === 0 ? (

                    <div className="empty-card">

                        <h2>No Bills Available</h2>

                        <p>Your service bills will appear here.</p>

                    </div>

                ) : (

                    bills.map((bill) => (

                        <div
                            key={bill.id}
                            className="bill-card"
                        >

                            <div className="bill-header">

                                <h2>Invoice #{bill.id}</h2>

                                <span>
                                    {bill.created_at?.slice(0, 10)}
                                </span>

                            </div>

                            <div className="bill-details">

                                <p>
                                    <strong>Owner:</strong> {bill.owner}
                                </p>

                                <p>
                                    <strong>Bike:</strong> {bill.bike_name}
                                </p>

                                <p>
                                    <strong>Registration:</strong> {bill.bike}
                                </p>

                                <p>
                                    <strong>Service:</strong> {bill.service_type}
                                </p>

                                <p>
                                    <strong>Appointment:</strong> {bill.appointment_date}
                                </p>

                                <hr />

                                <h3>Parts Used</h3>
                                {(bill.parts_used || []).length > 0 ? (
                                    <div>
                                        {(bill.parts_used || []).map((item, index) => (
                                            <p key={index}>
                                                - {item.name} × {item.quantity} @ ₹{item.unit_price} = ₹{Number(item.quantity || 0) * Number(item.unit_price || 0)}
                                            </p>
                                        ))}
                                    </div>
                                ) : (
                                    <p>No parts recorded.</p>
                                )}

                                <hr />

                                <p>
                                    <strong>Labour Charge:</strong> ₹{bill.labour_charge}
                                </p>

                                <p>
                                    <strong>Spare Parts:</strong> ₹{bill.spare_parts_charge}
                                </p>

                                <p>
                                    <strong>Discount:</strong> ₹{bill.discount}
                                </p>

                            </div>

                            <div className="bill-total">

                                Total Amount: <strong>₹{bill.total_amount}</strong>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}
