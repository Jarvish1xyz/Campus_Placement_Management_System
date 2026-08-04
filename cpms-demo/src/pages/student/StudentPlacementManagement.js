import React, { useCallback, useEffect, useState } from "react";
import Student from "../../components/student/Student";
import API from "../../api";
import { useNotice } from "../../NoticeContext";

function StudentPlacementManagement() {
  const [drives, setDrives] = useState([]);
  const [applications, setApplications] = useState([]);
  const { triggerNotice } = useNotice();

  const fetchData = useCallback(async () => {
    try {
      const [driveRes, applicationRes] = await Promise.all([
        API.get("/api/PlacementDrive"),
        API.get("/api/Application"),
      ]);

      const driveList = Array.isArray(driveRes.data) ? driveRes.data : [];
      const applicationList = Array.isArray(applicationRes.data) ? applicationRes.data : [];

      setDrives(driveList);
      setApplications(applicationList);
    } catch {
      triggerNotice("Failed to fetch placement data", "error");
    }
  }, [triggerNotice]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAddApplication = async (data) => {
    try {
      const selectedDrive = drives.find((drive) => String(drive.id) === String(data.placementDriveId));
      const payload = {
        applicationDate: data.applicationDate,
        placementDriveId: Number(data.placementDriveId),
        placementDriveName: selectedDrive?.jobRole || selectedDrive?.title || selectedDrive?.name || "Placement Drive",
        status: data.status || "Applied",
      };

      await API.post("/api/Application", payload);
      triggerNotice("Application added", "success");
      fetchData();
    } catch (err) {
      triggerNotice(err.response?.data?.msg || "Error adding application", "error");
    }
  };

  return <Student drives={drives} applications={applications} onAdd={handleAddApplication} />;
}

export default StudentPlacementManagement;
