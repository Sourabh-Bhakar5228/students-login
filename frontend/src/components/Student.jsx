import { useEffect, useState } from "react";

import API from "../api";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState([
    {
      name: "",
      age: "",
      email: "",
      mobile: "",
    },
  ]);

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addMore = () => {
    setForm([...form, { name: "", age: "", email: "", mobile: "" }]);
  };

  const submit = async () => {
    await API.post("/students", form);
    setForm([
      {
        name: "",
        age: "",
        email: "",
        mobile: "",
      },
    ]);
    fetchStudents();
  };

  const deleteStudent = async () => {
    await API.delete("/students", { data: { ids: selected } });
    setSelected([]);
    fetchStudents();
  };

  const filterStudents = students.filter(
    (s) =>
      s.name.include(search) ||
      s.email.include(search) ||
      s.mobile.include(search)
  );

  return (
    <div>
      <h1>Student management</h1>
      <input placeholder="Serach" onChange={(e) => setSearch(e.target.value)} />

      <table border="1">
        <thead>
          <tr>
            <th>Select</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>
          {filterStudents.map((s) => (
            <tr key={s.id}>
              <td>
                <input
                  type="chekbox"
                  onChange={setSelected(
                    e.target.checked
                      ? [...selected, s.id]
                      : selected.filter((id) => id !== s.id)
                  )}
                />
              </td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.email}</td>
              <td>{s.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={deleteStudent}>Delete Selected</button>

      <h2> add Student </h2>

      {form.map((f, i) => (
        <div key={1}>
          <input
            placeholder="Name"
            value={f.name}
            onChange={(e) => {
              const newForm = [...form];
              newForm[i].name = e.target.value;
              setForm(newForm);
            }}
          />
          <input
            placeholder="Age"
            value={f.age}
            onChange={(e) => {
              const newForm = [...form];
              newForm[i].age = e.target.value;
              setForm(newForm);
            }}
          />
          <input
            placeholder="Email"
            value={f.email}
            onChange={(e) => {
              const newForm = [...form];
              newForm[i].email = e.target.value;
              setForm(newForm);
            }}
          />
          <input
            placeholder="Mobile"
            value={f.mobile}
            onChange={(e) => {
              const newForm = [...form];
              newForm[i].mobile = e.target.value;
              setForm(newForm);
            }}
          />
        </div>
      ))}

      <button onClick={addMore}> Add more</button>
      <button onClick={submit}> submit</button>
    </div>
  );
}
