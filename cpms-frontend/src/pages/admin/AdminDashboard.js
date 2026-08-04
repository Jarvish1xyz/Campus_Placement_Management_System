import {
  DashboardCard,
  QuickActionCard,
  Timeline,
} from "../../components/common";

import DashboardRecentDrives from "../../components/admin/DashboardRecentDrives";
import DashboardTopCompanies from "../../components/admin/DashboardTopCompanies";

import {
  dashboardCards,
  quickActions,
  activities,
} from "../../data/dashboard";

function AdminDashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome */}

      <section>

        <h1 className="text-3xl font-bold text-slate-800">
          Good Evening, Milan 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome to Campus Placement Management System
        </p>

      </section>

      {/* Statistics */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {dashboardCards.map((card) => (

          <DashboardCard
            key={card.title}
            {...card}
          />

        ))}

      </section>

      {/* Quick Actions */}

      <section>

        <h2 className="text-xl font-semibold mb-5">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          {quickActions.map((action) => (

            <QuickActionCard
              key={action.title}
              {...action}
            />

          ))}

        </div>

      </section>

      {/* Recent Drives + Companies */}

      <section className="grid lg:grid-cols-2 gap-6">

        <DashboardRecentDrives />

        <DashboardTopCompanies />

      </section>

      {/* Timeline */}

      <Timeline activities={activities} />

    </div>
  );
}

export default AdminDashboard;