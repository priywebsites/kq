import { useState, useEffect } from "react";

interface BusinessHours {
  isOpen: boolean;
  currentStatus: string;
}

export function useBusinessHours(): BusinessHours {
  const [businessStatus, setBusinessStatus] = useState<BusinessHours>({
    isOpen: false,
    currentStatus: "CLOSED",
  });

  useEffect(() => {
    const updateBusinessStatus = () => {
      const now = new Date();
      const pittsburghTime = new Date(
        now.toLocaleString("en-US", { timeZone: "America/New_York" })
      );
      
      const day = pittsburghTime.getDay(); // 0 = Sunday, 1 = Monday, etc.
      const hour = pittsburghTime.getHours();
      const minute = pittsburghTime.getMinutes();
      const currentTime = hour * 100 + minute; // Convert to HHMM format

      let isOpen = false;

      if (day === 0) {
        // Sunday: 10 AM - 7 PM
        isOpen = currentTime >= 1000 && currentTime < 1900;
      } else if (day >= 1 && day <= 6) {
        // Monday - Saturday: 9 AM - 9 PM
        isOpen = currentTime >= 900 && currentTime < 2100;
      }

      setBusinessStatus({
        isOpen,
        currentStatus: isOpen ? "OPEN NOW" : "CLOSED",
      });
    };

    // Update immediately
    updateBusinessStatus();

    // Update every minute
    const interval = setInterval(updateBusinessStatus, 60000);

    return () => clearInterval(interval);
  }, []);

  return businessStatus;
}
