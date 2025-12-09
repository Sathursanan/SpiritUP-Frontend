import { useEffect, useState } from "react";
import mentorService from "../../services/mentorService";
import Input from "../common/Input";
import Button from "../common/Button";

const MentorProfileForm = () => {
  const [profile, setProfile] = useState({ bio: "", expertise: "", priceDefault: 0 });

  useEffect(() => {
    mentorService
      .getProfile()
      .then((data) => {
        if (data) setProfile({ ...data, expertise: data.expertise?.join(", ") || "" });
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await mentorService.updateProfile({
        ...profile,
        priceDefault: Number(profile.priceDefault),
        expertise: String(profile.expertise || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      alert("Profile Updated");
    } catch (err) {
      alert("Failed to update");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-dark-800 p-6 rounded-xl border border-dark-700 space-y-4 max-w-2xl"
    >
      <h3 className="text-xl font-bold text-white mb-4">Edit Profile</h3>

      <textarea
        className="w-full bg-dark-900 border border-dark-700 rounded-lg p-3 text-white"
        rows="4"
        placeholder="Bio"
        value={profile.bio}
        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
      />

      <Input
        placeholder="Expertise (comma separated)"
        value={profile.expertise}
        onChange={(e) => setProfile({ ...profile, expertise: e.target.value })}
      />

      <Input
        type="number"
        placeholder="Default Price"
        value={profile.priceDefault}
        onChange={(e) => setProfile({ ...profile, priceDefault: e.target.value })}
      />

      <Button type="submit">Save Profile</Button>
    </form>
  );
};

export default MentorProfileForm;
