import { useState } from "react";
import "./todo.css";

const Todo = () => {

    const [form, setForm] = useState({ text: "", status: "Pending" });
    const [tasks, setTasks] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.text.trim() === "") {
            setError("name is required!");
            return;
        }

        if (editIndex !== null) {
            const updatedTask = tasks.map((t, i) =>
                i === editIndex ? form : t
            );
            setTasks(updatedTask);
            setEditIndex(null);
        } else {
            setTasks([...tasks, form]);
        }

        setError("");
        setForm({ text: "", status: "Pending" });
    };

    const handleDelete = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const handleEdit = (index) => {
        setForm(tasks[index]);
        setEditIndex(index);
    };

    return (
        <div className="todo-container">
            <form onSubmit={handleSubmit} className="todo-form">
                <h2>Task Management</h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <input
                    type="text"
                    name="text"
                    value={form.text}
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>

                <button>
                    {editIndex !== null ? "Update Task" : "Add Task"}
                </button>
            </form>

            <table>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Task Name</th>
                        <th>Status</th>
                        <th colSpan={2}>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((t, i) => (
                        <tr key={i}>
                            <td>{i + 1}</td>
                            <td>{t.text}</td>
                            <td>{t.status}</td>
                            <td>
                                <button onClick={() => handleEdit(i)}>
                                    Edit
                                </button>
                            </td>
                            <td>
                                <button onClick={() => handleDelete(i)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Todo;