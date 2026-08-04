import { Trophy } from "lucide-react";
import { topCompanies } from "../../data/dashboard";

function DashboardTopCompanies() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 h-full">
      <h2 className="text-lg font-semibold mb-5">
        Top Recruiting Companies
      </h2>

      <div className="space-y-3">
        {topCompanies.map((company, index) => (
          <div
            key={index}
            className="
              flex
              items-center
              justify-between
              border
              rounded-xl
              p-4
              hover:bg-slate-50
              transition
            "
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <Trophy
                  size={18}
                  className="text-blue-600"
                />
              </div>

              <span className="font-medium">
                {company}
              </span>
            </div>

            <span className="text-xs text-slate-500">
              Top Recruiter
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardTopCompanies;