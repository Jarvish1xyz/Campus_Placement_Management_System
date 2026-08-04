import { X } from "lucide-react";
import { useState, useEffect } from "react";
import CompanyForm from "./CompanyForm";

function CompanyFormModal({

    open,

    onClose,

    onSave,
    editingCompany

}) {

    const emptyCompany = {
        companyName: "",
        hrName: "",
        email: "",
        phone: "",
        website: "",
        location: "",
        package: "",
        cgpaCriteria: "",
        driveDate: "",
        status: "Upcoming",
        description: ""
    };

    const [formData, setFormData] = useState(emptyCompany);

    useEffect(() => {

        if (editingCompany) {

            setFormData(editingCompany);

        } else {

            setFormData(emptyCompany);

        }

    }, [editingCompany]);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const submit = () => {

        const company = {

            id: editingCompany?.id || Date.now(),

            ...formData

        };

        onSave(company);

        setFormData(emptyCompany);

        onClose();

    };
    if (!open) return null;

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                bg-black/40
                backdrop-blur-sm
                overflow-y-auto
                p-6
            "
        >
            <div className="min-h-full flex items-center justify-center">

                <div
                    className="
                    bg-white
                    rounded-3xl
                    w-full
                    max-w-5xl
                    max-h-[90vh]
                    overflow-y-auto
                    p-8
                "
                >

                    <div className="flex justify-between items-center mb-8">

                        <div>

                            <h2 className="text-3xl font-bold">

                                Add Company

                            </h2>

                            <p className="text-slate-500">

                                Fill student information.

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="p-2 rounded-xl hover:bg-slate-100"

                        >

                            <X />

                        </button>

                    </div>

                    <CompanyForm

                        formData={formData}

                        handleChange={handleChange}

                    />

                    <div className="flex justify-end gap-4 mt-10">

                        <button

                            onClick={onClose}

                            className="px-6 py-3 rounded-xl border"

                        >

                            Cancel

                        </button>

                        <button

                            onClick={submit}

                            className="px-6 py-3 rounded-xl bg-blue-600 text-white"

                        >

                            Save Company

                        </button>

                    </div>

                </div>
            </div>

        </div>

    );

}

export default CompanyFormModal;