import {
    Plus,
    Filter,
} from "lucide-react";

import {
    PageHeader,
    SearchBar,
    PrimaryButton,
    Table,
} from "../../components/common";

import { drives } from "../../data/drives";
import DriveRow from "../../components/admin/DriveRow";

function CompanyPage() {

    const columns = [
        "Company",
        "Role",
        "CTC",
        "Eligibility",
        "Drive Date",
        "Status",
        "Actions",
    ];

    return (

        <div>

            <PageHeader

                title="Drives"

                subtitle="Manage all registered drives."

                rightSection={

                    <PrimaryButton>

                        <div className="flex items-center gap-2">

                            <Plus size={18} />

                            Add Drive

                        </div>

                    </PrimaryButton>

                }

            />

            {/* Filters */}

            <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">

                <div className="flex flex-wrap gap-4 items-center justify-between">

                    <SearchBar placeholder="Search students..." />

                    <div className="flex gap-3">

                        <button
                            className="
                flex
                items-center
                gap-2
                px-4
                py-2
                border
                rounded-xl
                hover:bg-slate-50
              "
                        >
                            <Filter size={18} />

                            Filters

                        </button>

                    </div>

                </div>

            </div>

            {/* Student Table */}

            <Table
                columns={columns}
                data={drives}
                renderRow={(drive) => (
                    <DriveRow
                        key={drive.id}
                        {...drive}
                    />
                )}
            />

            {/* Pagination */}

            <div className="flex justify-between items-center mt-6">

                <p className="text-sm text-slate-500">
                    Showing 1 to {drives.length} of {drives.length} drives
                </p>

                <div className="flex gap-2">

                    <button className="px-4 py-2 border rounded-lg hover:bg-slate-50">
                        Previous
                    </button>

                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                        1
                    </button>

                    <button className="px-4 py-2 border rounded-lg hover:bg-slate-50">
                        Next
                    </button>

                </div>

            </div>

        </div>

    );

}

export default CompanyPage;