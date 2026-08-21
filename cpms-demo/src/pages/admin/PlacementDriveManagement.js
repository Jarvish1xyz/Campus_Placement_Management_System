import React, { useEffect, useState, useCallback } from "react";
import PlacementDrive from "../../components/admin/PlacementDrive";
import { useNotice } from "../../NoticeContext";
import API from "../../api";

const PlacementDriveManagement = () => {
    const [drives, setDrives] = useState([]);
    const [companies, setCompanies] = useState([]);
    const { triggerNotice } = useNotice();

    const fetchDrives = useCallback(async () => {
        try {
            const storedDrives = await API.get("/api/PlacementDrive");
            setDrives(storedDrives.data.data);
            const cmp = await API.get("/api/Company");
            setCompanies(cmp.data.data);
        } catch {
            triggerNotice("Failed to fetch placement drives", "error");
        }
    }, [triggerNotice]);

    useEffect(() => {
        fetchDrives();
    }, []);

    const handleAddDrive = async (data) => {
        try {
            await API.post("/api/PlacementDrive", {
                ...data,
                companyId: 1
            });
            triggerNotice("Placement drive added", "success");
        } catch (err) {
            triggerNotice(err.response?.data?.msg || "Error adding placement drive", "error");
        }
    };

    const handleDeleteDrive = async (id) => {
        try {
            await API.delete(`/api/PlacementDrive/${id}`)
            triggerNotice("Placement drive deleted", "success");
            fetchDrives();
        } catch {
            triggerNotice("Error deleting placement drive", "error");
        }
    };

    const handleUpdateDrive = async (id, data) => {
        try {
            await API.patch(`/api/PlacementDrive/${id}`, data);
            await fetchDrives();
        } catch {
            triggerNotice("Error updating placement drive", "error");
        }
    };

    return (
        <PlacementDrive
            drives={drives}
            onDelete={handleDeleteDrive}
            onAdd={handleAddDrive}
            onUpdate={handleUpdateDrive}
            company={companies}
        />
    );
};

export default PlacementDriveManagement;
