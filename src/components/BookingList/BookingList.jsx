import { useState } from "react";
import styles from "./BookingList.module.css";

const mockBookings = [
  {
    _id: "1",
    name: "John Doe",
    bookingDate: "2023-10-01",
    email: "john.doe@example.com",
    comment: "Looking forward to it!",
  },
  {
    _id: "2",
    name: "Jane Smith",
    bookingDate: "2023-10-05",
    email: "jane.smith@example.com",
    comment: "",
  },
];

const BookingsList = () => {
  const [bookings, setBookings] = useState(mockBookings);

  const handleDelete = (id) => {
    setBookings((prevBookings) =>
        prevBookings.filter((booking) => booking._id !== id)
    );
  };

  if (!bookings.length)
    return <p className={styles.noData}>No bookings found.</p>;

  return (
      <div className={styles.bookings}>
        <h2 className={styles.title}>All Bookings</h2>
        <ul className={styles.bookingsList}>
          {bookings.map((booking) => (
              <li key={booking._id} className={styles.bookingItem}>
                <strong>{booking.name}</strong> –{" "}
                {new Date(booking.bookingDate).toLocaleDateString()} –{" "}
                <span className={styles.email}>{booking.email}</span>
                {booking.comment && (
                    <span className={styles.comment}>Comment: {booking.comment}</span>
                )}
                <button
                    className={styles.deleteButton}
                    onClick={() => handleDelete(booking._id)}
                >
                  Delete
                </button>
              </li>
          ))}
        </ul>

        <p className={styles.total}>
          Total Bookings: <strong>{bookings.length}</strong>
        </p>
      </div>
  );
};

export default BookingsList;