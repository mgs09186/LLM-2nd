import "./App.css";
import useForm from "./components/UseForm";

function App() {
  const { values, setFieldValue, handleChange, reset } = useForm({
    title: "",
    type: "",
    agree: false,
    file: null,
  });

  return (
    <>
      <p>타이틀</p>
      <input
        type="text"
        name="title"
        value={values.title}
        onChange={handleChange}
      />
      <p>타입</p>
      <input
        type="text"
        name="type"
        value={values.type}
        onChange={handleChange}
      />
      <p>체크박스?</p>
      <input
        type="checkbox"
        name="agree"
        checked={values.agree}
        onChange={handleChange}
      />
      <p>파일</p>
      <input
        type="file"
        name="file"
        onChange={(e) => setFieldValue(e.target.name, e.target.files?.[0])}
      />
      <p>제출</p>
      <button onClick={reset}>제출!</button>
    </>
  );
}

export default App;