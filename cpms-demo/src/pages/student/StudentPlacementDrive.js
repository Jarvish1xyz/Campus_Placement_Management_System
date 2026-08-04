import React, { useCallback, useEffect, useState } from "react";
import PlacementDrive from "../../components/student/PlacementDrive";
import API from "../../api";
import { useNotice } from "../../NoticeContext";

function StudentPlacementDrive() {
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

  return <PlacementDrive drives={drives} />;
}

export default StudentPlacementDrive;
