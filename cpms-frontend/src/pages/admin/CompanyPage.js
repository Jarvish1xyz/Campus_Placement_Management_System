import { useState } from "react";
import { Plus, Search } from "lucide-react";

import companiesData from "../../data/companies";

import {
    loadCompanies,
    saveCompanies
} from "../../utils/companyStorage";

import CompanyTable from "../../components/admin/CompanyTable";
import CompanyFormModal from "../../components/admin/CompanyFormModal";

import { PageHeader } from "../../components/common";

function CompanyPage() {

    const [companies,setCompanies]=useState(
        loadCompanies(companiesData)
    );

    const [search,setSearch]=useState("");

    const [showModal,setShowModal]=useState(false);

    const [editingCompany,setEditingCompany]=useState(null);

    const filteredCompanies=companies.filter(company=>

        company.companyName
        .toLowerCase()
        .includes(search.toLowerCase())

    );

    const saveCompany=(company)=>{

        let updated;

        if(editingCompany){

            updated=companies.map(item=>

                item.id===company.id
                ? company
                : item

            );

        }

        else{

            updated=[...companies,company];

        }

        setCompanies(updated);

        saveCompanies(updated);

        setEditingCompany(null);

        setShowModal(false);

    };

    const deleteCompany=(id)=>{

        const updated=companies.filter(

            company=>company.id!==id

        );

        setCompanies(updated);

        saveCompanies(updated);

    };

    return(

        <>

            <PageHeader

                title="Company Management"

                subtitle="Manage recruiting companies."

            />

            <div className="bg-white rounded-3xl p-6 mb-8">

                <div className="flex justify-between">

                    <div className="relative w-80">

                        <Search
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-400"
                        />

                        <input

                            value={search}

                            onChange={(e)=>

                                setSearch(e.target.value)

                            }

                            placeholder="Search Company"

                            className="w-full border rounded-xl py-3 pl-11"

                        />

                    </div>

                    <button

                        onClick={()=>setShowModal(true)}

                        className="bg-blue-600 text-white px-6 py-3 rounded-xl flex gap-2"

                    >

                        <Plus size={18}/>

                        Add Company

                    </button>

                </div>

            </div>

            <CompanyTable

                companies={filteredCompanies}

                onDelete={deleteCompany}

                onEdit={(company)=>{

                    setEditingCompany(company);

                    setShowModal(true);

                }}

            />

            <CompanyFormModal

                open={showModal}

                editingCompany={editingCompany}

                onClose={()=>{

                    setEditingCompany(null);

                    setShowModal(false);

                }}

                onSave={saveCompany}

            />

        </>

    );

}

export default CompanyPage;