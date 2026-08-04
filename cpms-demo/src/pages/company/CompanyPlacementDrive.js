import React, { useCallback, useEffect, useState } from "react";
import PlacementDrive from "../../components/company/PlacementDrive";
import API from "../../api";
import { useNotice } from "../../NoticeContext";

function CompanyPlacementDrive() {
  const [drives, setDrives] = useState([]);
  const { triggerNotice } = useNotice();

  const fetchDrives = useCallback(async () => {
    try {
      const res = await API.get("/api/PlacementDrive");
      setDrives(Array.isArray(res.data) ? res.data : []);
    } catch {
      triggerNotice("Failed to fetch placement drives", "error");
    }
  }, [triggerNotice]);

  useEffect(() => {
    fetchDrives();
  }, [fetchDrives]);

  const handleAddDrive = async (data) => {
    try {
      await API.post("/api/PlacementDrive", {
        ...data,
        status: data.status || "Upcoming",
      });
      triggerNotice("Placement drive added", "success");
      fetchDrives();
    } catch (err) {
      triggerNotice(err.response?.data?.msg || "Error adding placement drive", "error");
    }
  };

  return <PlacementDrive drives={drives} onAdd={handleAddDrive} />;
}

export default CompanyPlacementDrive;
