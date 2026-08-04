import React, { useCallback, useEffect, useState } from "react";
import Application from "../../components/student/Application";
import AddApplicationModal from "../../components/student/AddApplicationModal";
import API from "../../api";
import { useNotice } from "../../NoticeContext";

function StudentApplication() {
  const [drives, setDrives] = useState([]);
  const [applications, setApplications] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { triggerNotice } = useNotice();

  const fetchData = useCallback(async () => {
    try {
      const [driveRes, applicationRes] = await Promise.all([
        API.get("/api/PlacementDrive"),
        API.get("/api/Application"),
      ]);

      setDrives(Array.isArray(driveRes.data) ? driveRes.data : []);
      setApplications(Array.isArray(applicationRes.data) ? applicationRes.data : []);
    } catch {
      triggerNotice("Failed to fetch application data", "error");
    }
  }, [triggerNotice]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAddApplication = async (data) => {
    try {
      const selectedDrive = drives.find((drive) => String(drive.id) === String(data.placementDriveId));
      await API.post("/api/Application", {
        applicationDate: data.applicationDate,
        placementDriveId: Number(data.placementDriveId),
        placementDriveName: selectedDrive?.jobRole || selectedDrive?.title || selectedDrive?.name || "Placement Drive",
        status: data.status || "Applied",
      });
      triggerNotice("Application added", "success");
      fetchData();
    } catch (err) {
      triggerNotice(err.response?.data?.msg || "Error adding application", "error");
    }
  };

  return (
    <>
      <Application applications={applications} onAdd={() => setIsAddModalOpen(true)} />
      {isAddModalOpen && (
        <AddApplicationModal
          drives={drives}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(form) => {
            handleAddApplication(form);
            setIsAddModalOpen(false);
          }}
        />
      )}
    </>
  );
}

export default StudentApplication;
