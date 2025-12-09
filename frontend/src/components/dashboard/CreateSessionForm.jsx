import { useState } from "react";
import mentorService from "../../services/mentorService";
import Input from "../common/Input";
import Button from "../common/Button";

const CreateSessionForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startTime: "",
    durationMinutes: 60,
    price: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await mentorService.createSession({
        ...form,
        durationMinutes: Number(form.durationMinutes),
        price: Number(form.price),
      });
      alert("Session Created!");
      onSuccess?.();
      setForm({ title: "", description: "", startTime: "", durationMinutes: 60, price: 0 });
    } catch (err) {
      alert("Error creating session");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-dark-800 p-6 rounded-xl border border-dark-700 space-y-4 max-w-2xl"
    >
      <h3 className="text-xl font-bold text-white mb-4">Create New Session</h3>

      <Input
        name="title"
        placeholder="Session Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <textarea
        className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 focus:ring-2 focus:ring-primary-500"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-slate-400 block mb-1">Start Time</label>
          <Input
            type="datetime-local"
            name="startTime"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="text-sm text-slate-400 block mb-1">Duration (min)</label>
          <Input
            type="number"
            name="durationMinutes"
            value={form.durationMinutes}
            onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
            required
          />
        </div>
      </div>

      <Input
        type="number"
        placeholder="Price (LKR)"
        name="price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />

      <Button type="submit">Publish Session</Button>
    </form>
  );
};

export default CreateSessionForm;
