import React, { useEffect, useState } from "react";
import { client } from "../utils/suiInteractions";
import { PACKAGE_ID, MODULE_NAME } from "../constants";
import type { SuiEvent } from "@mysten/sui.js/client";

const EventsFeed: React.FC = () => {
  const [events, setEvents] = useState<SuiEvent[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await client.queryEvents({ query: { MoveModule: { package: PACKAGE_ID, module: MODULE_NAME } }, limit: 20 });
        setEvents(response.data || []);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div>
      <h2>Recent Marketplace Events</h2>
      <ul>
        {events.map((event, idx) => (
          <li key={idx}>{event.type} - {JSON.stringify(event.parsedJson)}</li>
        ))}
      </ul>
    </div>
  );
};

export default EventsFeed;
