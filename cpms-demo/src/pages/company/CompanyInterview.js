import React, { useEffect, useState } from "react";
import Interview from "../../components/company/Interview";
import AddInterviewModal from "../../components/company/AddInterviewModal";
import { useNotice } from "../../NoticeContext";

function CompanyInterview() {
  const [interviews, setInterviews] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { triggerNotice } = useNotice();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("companyInterviews") || "[]");
    setInterviews(stored);
  }, []);

  const handleAddInterview = (data) => {
    const next = [...interviews, { ...data, id: Date.now() }];
    setInterviews(next);
    localStorage.setItem("companyInterviews", JSON.stringify(next));
    triggerNotice("Interview added", "success");
  };

  return (
    <Interview
      interviews={interviews}
      onAdd={(form) => {
        handleAddInterview(form);
        setIsAddModalOpen(false);
      }}
    />
  );
}

export default CompanyInterview;
