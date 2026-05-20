import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import EventList from "./components/EventList";
import EventDetails from "./components/EventDetails";
import BookingForm from "./components/BookingForm";
import Summary from "./components/Summary";
import Admin from "./components/Admin";

import "./App.css";
import eventsData from "./data/events";

function App() {

    useEffect(() => {
        if (!localStorage.getItem("events")) {
            localStorage.setItem("events", JSON.stringify(eventsData));
        }
    }, []);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<EventList />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/register/:id" element={<BookingForm />} />
                <Route path="/success" element={<Summary />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
        </Router>
    );
}

export default App;