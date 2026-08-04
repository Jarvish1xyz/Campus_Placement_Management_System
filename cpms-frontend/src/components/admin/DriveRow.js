import { Eye, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "../common";

function DriveRow(drive) {
  return (
    <tr className="border-b hover:bg-slate-50">

      <td className="px-6 py-4 font-medium">{drive.company}</td>

      <td className="px-6 py-4">{drive.role}</td>

      <td className="px-6 py-4">{drive.ctc}</td>

      <td className="px-6 py-4">{drive.eligibility}</td>

      <td className="px-6 py-4">{drive.driveDate}</td>

      <td className="px-6 py-4">
        <StatusBadge status={drive.status} />
      </td>

      <td className="px-6 py-4">

        <div className="flex gap-3">

          <button className="text-blue-600">
            <Eye size={18}/>
          </button>

          <button className="text-green-600">
            <Pencil size={18}/>
          </button>

          <button className="text-red-600">
            <Trash2 size={18}/>
          </button>

        </div>

      </td>

    </tr>
  );
}

export default DriveRow;