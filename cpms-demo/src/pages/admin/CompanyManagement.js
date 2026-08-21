import React, { useEffect, useState, useCallback } from "react";
import Student from "../../components/admin/Student";
import API from "../../api";
import { useNotice } from "../../NoticeContext";
import Company from "../../components/admin/Company";

const CompanyManagement = () => {
    // const universityId = JSON.parse(localStorage.getItem("user") || "null")?.university;

    const [companies, setCompanies] = useState([]);

    const { triggerNotice } = useNotice();


    const fetchCompanies = useCallback( async () => {
        try {
            const res = await API.get("/api/Company");
            setCompanies(res.data.data);
        } catch {
            triggerNotice("Failed to fetch companies", "error");
        }
    }, [triggerNotice]);

    useEffect(() => {
        fetchCompanies();
    },[]);

    const handleAddCompany = async (data) => {
        try {
            console.log(data);
            await API.post("/api/Company", {
                ...data
            });

            triggerNotice("Company added", "success");
            fetchCompanies();
        } catch (err) {
            triggerNotice(err.response?.data?.msg || "Error adding company", "error");
        }
    };

    const handleDeleteCompany = async (id) => {
        try {
            await API.delete(`/api/Company/${id}`);
            triggerNotice("Company deleted", "success");
            fetchCompanies();
        } catch {
            triggerNotice("Error deleting company", "error");
        }
    };

    return (
        <Company
            company={companies}
            onDelete={handleDeleteCompany}
            onAdd={handleAddCompany}
        />
    );
};

export default CompanyManagement;