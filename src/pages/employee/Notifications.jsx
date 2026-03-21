import { useEffect, useState } from "react";

const Notifications = () => {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    const stored =
      JSON.parse(localStorage.getItem("notifications")) || [];

    const currentUser =
      JSON.parse(localStorage.getItem("currentUser"));

    const userNotifications = stored.filter(
      (n) => n.email === currentUser?.email
    );

    setNotifications(userNotifications.reverse());

  }, []);

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-6">
        Notifications
      </h2>

      {notifications.length === 0 ? (

        <p>No notifications yet</p>

      ) : (

        <ul className="space-y-3">

          {notifications.map((n, index) => (

            <li key={index} className="border p-3 rounded bg-gray-50">

              <p>{n.message}</p>

              <p className="text-sm text-gray-500">
                {n.date}
              </p>

            </li>

          ))}

        </ul>

      )}

    </div>

  );
};

export default Notifications;