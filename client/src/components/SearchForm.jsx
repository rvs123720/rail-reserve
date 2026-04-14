import { useEffect, useState } from "react";
import api from "../api/client";

const defaultForm = {
  source: "",
  destination: "",
  date: "",
};

const SearchForm = ({ initialValues = defaultForm, onSearch, compact = false }) => {
  const [formData, setFormData] = useState(initialValues);
  const [stations, setStations] = useState([]);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  useEffect(() => {
    const loadStations = async () => {
      const { data } = await api.get("/trains/stations");
      setStations(data);
    };

    loadStations();
  }, []);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-4 rounded-3xl bg-white p-5 shadow-soft ${compact ? "md:grid-cols-4" : "md:grid-cols-4 md:p-6"}`}
    >
      {["source", "destination"].map((field) => (
        <label key={field} className="text-sm font-medium text-slate-700">
          <span className="mb-2 block capitalize">{field}</span>
          <select
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-400"
            name={field}
            value={formData[field]}
            onChange={handleChange}
            required
          >
            <option value="">Select {field}</option>
            {stations.map((station) => (
              <option key={station._id} value={station.code}>
                {station.city} ({station.code})
              </option>
            ))}
          </select>
        </label>
      ))}

      <label className="text-sm font-medium text-slate-700">
        <span className="mb-2 block">Travel Date</span>
        <input
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-400"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </label>

      <button
        className="self-end rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        type="submit"
      >
        Search Trains
      </button>
    </form>
  );
};

export default SearchForm;
