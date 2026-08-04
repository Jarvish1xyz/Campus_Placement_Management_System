function CompanyForm({ formData, handleChange }) {
  return (
    <div className="grid grid-cols-2 gap-6">

      <div>
        <label className="block font-medium mb-2">Company Name</label>
        <input
          type="text"
          name="companyName"
          value={formData.companyName || ""}
          onChange={handleChange}
          placeholder="Google"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">HR Name</label>
        <input
          type="text"
          name="hrName"
          value={formData.hrName || ""}
          onChange={handleChange}
          placeholder="John Doe"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email || ""}
          onChange={handleChange}
          placeholder="hr@company.com"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Phone</label>
        <input
          type="text"
          name="phone"
          value={formData.phone || ""}
          onChange={handleChange}
          placeholder="9876543210"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Website</label>
        <input
          type="text"
          name="website"
          value={formData.website || ""}
          onChange={handleChange}
          placeholder="https://company.com"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Location</label>
        <input
          type="text"
          name="location"
          value={formData.location || ""}
          onChange={handleChange}
          placeholder="Bangalore"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Package (LPA)</label>
        <input
          type="number"
          name="package"
          value={formData.package || ""}
          onChange={handleChange}
          placeholder="12"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Eligible CGPA</label>
        <input
          type="number"
          step="0.1"
          name="cgpaCriteria"
          value={formData.cgpaCriteria || ""}
          onChange={handleChange}
          placeholder="7.0"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Drive Date</label>
        <input
          type="date"
          name="driveDate"
          value={formData.driveDate || ""}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Status</label>
        <select
          name="status"
          value={formData.status || "Upcoming"}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        >
          <option>Upcoming</option>
          <option>Open</option>
          <option>Closed</option>
        </select>
      </div>

      <div className="col-span-2">
        <label className="block font-medium mb-2">Description</label>
        <textarea
          rows={4}
          name="description"
          value={formData.description || ""}
          onChange={handleChange}
          placeholder="Company details..."
          className="w-full border rounded-xl p-3 resize-none"
        />
      </div>

    </div>
  );
}

export default CompanyForm;