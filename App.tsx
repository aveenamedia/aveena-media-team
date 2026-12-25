
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [members, setMembers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("Loading...");

  async function loadData() {
    const { data: m, error: me } = await supabase
      .from("members").select("*").order("created_at", { ascending: false });

    const { data: j, error: je } = await supabase
      .from("jobs").select("*").order("created_at", { ascending: false });

    if (me || je) {
      setMessage("Xogta lama soo qaadi karin.");
      return;
    }

    setMembers(m || []);
    setJobs(j || []);
    setMessage("");
  }

  async function addMember() {
    if (!name.trim() || !username.trim()) {
      setMessage("Buuxi magaca iyo username-ka.");
      return;
    }

    const { error } = await supabase.from("members").insert({
      name: name.trim(),
      username: username.trim()
    });

    if (error) {
      setMessage("Khalad: " + error.message);
      return;
    }

    setName("");
    setUsername("");
    setMessage("Xubinta waa lagu daray!");
    loadData();
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main style={{
      background: "#090909", color: "white", minHeight: "100vh",
      padding: 20, fontFamily: "Arial"
    }}>
      <h1 style={{ color: "#d4af37" }}>AVEENA MEDIA</h1>
      <p>Team Management</p>

      <hr />

      <h2>Ku dar xubin cusub</h2>
      <input placeholder="Magaca xubinta" value={name}
        onChange={e => setName(e.target.value)} />
      <input placeholder="Username" value={username}
        onChange={e => setUsername(e.target.value)} />
      <button onClick={addMember}>Ku dar xubinta</button>

      <p>{message}</p>

      <hr />
      <h2>Xubnaha kooxda ({members.length})</h2>
      {members.map(member => (
        <section key={member.id} style={{
          background: "#191919", padding: 12, marginBottom: 10,
          borderRadius: 8
        }}>
          <b>{member.name}</b>
          <p>@{member.username}</p>
          <p>Dhibco: {member.points}</p>
        </section>
      ))}

      <hr />
      <h2>Shaqooyinka ({jobs.length})</h2>
      {jobs.map(job => (
        <section key={job.id} style={{
          background: "#191919", padding: 12, marginBottom: 10,
          borderRadius: 8
        }}>
          <b>{job.title}</b>
          <p>{job.category}</p>
          <p>{job.status}</p>
        </section>
      ))}
    </main>
  );
}
