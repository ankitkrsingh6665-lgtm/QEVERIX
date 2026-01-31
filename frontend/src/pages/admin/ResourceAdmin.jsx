import { useEffect, useState } from "react";
import axios from "axios";

export default function ResourceAdmin() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
    url: "",
    createdBy: "",
  });

  // Fetch resources with pagination
  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:8085/api/v1/resources?page=${page}&size=${size}`
      );
      setResources(res.data.content || res.data);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [page]);

  // Handle form changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Open modal for Add or Edit
  const handleOpenModal = (resource = null) => {
    setEditingResource(resource);
    if (resource) setFormData({ ...resource });
    else
      setFormData({
        title: "",
        description: "",
        type: "",
        url: "",
        createdBy: "",
      });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingResource(null);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingResource) {
        // Update
        await axios.put(
          `http://localhost:8085/api/v1/resources/${editingResource.id}`,
          formData
        );
      } else {
        // Add
        await axios.post(`http://localhost:8085/api/v1/resources`, formData);
      }
      fetchResources();
      handleCloseModal();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete resource
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) return;
    try {
      await axios.delete(`http://localhost:8085/api/v1/resources/${id}`);
      fetchResources();
    } catch (err) {
      console.error(err);
    }
  };

  const handleNext = () => page < totalPages - 1 && setPage(page + 1);
  const handlePrev = () => page > 0 && setPage(page - 1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Admin Resource Management</h2>
        <button
          onClick={() => handleOpenModal()}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Add Resource
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-10">Loading...</p>
      ) : resources.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No resources found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border">Title</th>
                <th className="px-4 py-2 border">Type</th>
                <th className="px-4 py-2 border">Created By</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-2 border">{r.title}</td>
                  <td className="px-4 py-2 border">{r.type}</td>
                  <td className="px-4 py-2 border">{r.createdBy}</td>
                  <td className="px-4 py-2 border flex gap-2">
                    <button
                      onClick={() => handleOpenModal(r)}
                      className="bg-green-500 text-white px-2 py-1 rounded text-sm hover:bg-green-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-3">
        <button
          onClick={handlePrev}
          disabled={page === 0}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 transition"
        >
          Previous
        </button>
        <span className="px-4 py-2 text-gray-700">
          Page {page + 1} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={page >= totalPages - 1}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 transition"
        >
          Next
        </button>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-xl font-semibold mb-4">
              {editingResource ? "Edit Resource" : "Add Resource"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
              />
              <input
                type="text"
                name="type"
                placeholder="Type (e.g., pdf, video)"
                value={formData.type}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
                required
              />
              <input
                type="text"
                name="url"
                placeholder="URL"
                value={formData.url}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
                required
              />
              <input
                type="text"
                name="createdBy"
                placeholder="Created By"
                value={formData.createdBy}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-300"
              />

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  {editingResource ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
