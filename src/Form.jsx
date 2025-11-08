import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    gender: "",
    subjects: [],
    resume: null,
    choice: "",
    about: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        const newSubjects = checked
          ? [...prev.subjects, value]
          : prev.subjects.filter((sub) => sub !== value);
        return { ...prev, subjects: newSubjects };
      });
    } else if (type === "file") {
      setFormData((prev) => ({ ...prev, resume: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(`Form submitted!\n\n${JSON.stringify(formData, null, 2)}`);
  };

  return (
    <div>
      <h1>Form Data:</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" onChange={handleChange} /><br /><br />

        <label>Email:</label>
        <input type="email" name="email" onChange={handleChange} /><br /><br />

        <label>Contact:</label>
        <input type="text" name="contact" onChange={handleChange} /><br /><br />

        <label>Gender:</label><br />
        <input type="radio" id="male" name="gender" value="male" onChange={handleChange} />
        <label htmlFor="male">Male</label>

        <input type="radio" id="female" name="gender" value="female" onChange={handleChange} />
        <label htmlFor="female">Female</label>

        <input type="radio" id="other" name="gender" value="other" onChange={handleChange} />
        <label htmlFor="other">Other</label>
        <br /><br />

        <label>Your Best Subject:</label><br />
        <input type="checkbox" id="english" name="subjects" value="english" onChange={handleChange} />
        <label htmlFor="english">English</label>

        <input type="checkbox" id="maths" name="subjects" value="maths" onChange={handleChange} />
        <label htmlFor="maths">Maths</label>

        <input type="checkbox" id="physics" name="subjects" value="physics" onChange={handleChange} />
        <label htmlFor="physics">Physics</label>
        <br /><br />

        <label>Upload Resume:</label><br />
        <input type="file" name="resume" onChange={handleChange} /><br /><br />

        <label>Select Your Choice:</label>
        <select name="choice" onChange={handleChange}>
          <option value="">--Select--</option>
          <option value="volvo">Volvo</option>
          <option value="saab">Saab</option>
          <option value="fiat">Fiat</option>
          <option value="audi">Audi</option>
        </select>
        <br /><br />

        <label>About you:</label><br />
        <textarea name="about" rows="5" cols="30" onChange={handleChange}></textarea>
        <br /><br />

        <button type="submit">Submit</button>&nbsp;&nbsp;
        <button type="reset">Reset</button>
      </form>
    </div>
  );
}
