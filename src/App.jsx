import { useState } from "react";

const initialData = {
  author: '',
  title: '',
  description: '',
  stato: "private",
};

const API_URL = "";

function App() {
  const [formData, setFormData] = useState(initialData);

  return (
    <div></div>
  );
}
export default App;
